-- TrueRank — Supabase Schema
-- Run this in the Supabase SQL editor

-- Enable citext for case-insensitive email comparison
create extension if not exists citext;

-- ── Waitlist ──────────────────────────────────────────────────────────────
create table if not exists waitlist (
  id            uuid primary key default gen_random_uuid(),
  email         citext not null unique,
  interests     text[] not null default '{}',
  city          text,
  referral_code text not null unique,
  referred_by   uuid references waitlist(id) on delete set null,
  confirmed_at  timestamptz,
  invited_at    timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Position view (rank by created_at, bump up by referral count)
create or replace view waitlist_ranked as
select
  w.*,
  row_number() over (
    order by
      (select count(*) from waitlist r where r.referred_by = w.id) desc,
      w.created_at asc
  ) as position
from waitlist w;

-- ── Places ────────────────────────────────────────────────────────────────
create table if not exists places (
  id                   uuid primary key default gen_random_uuid(),
  google_place_id      text unique,
  name                 text not null,
  name_kana            text,
  city                 text not null,
  area                 text,
  category             text not null,
  lat                  numeric(10,7),
  lng                  numeric(10,7),
  price_range          smallint check (price_range between 1 and 4),
  opened_at            date,
  closed_at            date,
  raw_google_rating    numeric(3,1),
  raw_tabelog_rating   numeric(3,1),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- ── Reviewers (anonymised) ────────────────────────────────────────────────
create table if not exists reviewers (
  id                        uuid primary key default gen_random_uuid(),
  source                    text not null,  -- 'google' | 'tabelog' | 'retty'
  source_user_hash          text not null unique,
  estimated_locality_areas  text[] not null default '{}',
  trust_score               numeric(5,2) check (trust_score between 0 and 100),
  flags                     text[] not null default '{}',  -- 'cluster','fast_burst','shop_related'
  first_seen_at             timestamptz,
  last_seen_at              timestamptz,
  created_at                timestamptz not null default now()
);

-- ── Reviews (raw) ─────────────────────────────────────────────────────────
create table if not exists reviews (
  id               uuid primary key default gen_random_uuid(),
  place_id         uuid not null references places(id) on delete cascade,
  reviewer_id      uuid not null references reviewers(id),
  source           text not null,
  source_review_id text not null,
  rating           numeric(3,1) check (rating between 1 and 5),
  body             text,
  posted_at        timestamptz,
  weight           numeric(5,3) check (weight between 0 and 3),
  is_locality      boolean not null default false,
  is_suspect       boolean not null default false,
  bias_factor      numeric(4,2) check (bias_factor between -2 and 2),
  created_at       timestamptz not null default now(),
  unique (source, source_review_id)
);

-- ── Place scores (daily batch) ────────────────────────────────────────────
create table if not exists place_scores (
  place_id           uuid primary key references places(id) on delete cascade,
  city               text not null,
  category           text not null,
  truerank_score     numeric(4,2) check (truerank_score between 0 and 10),
  locality_ratio     numeric(5,4) check (locality_ratio between 0 and 1),
  trust_avg          numeric(5,2) check (trust_avg between 0 and 100),
  bias_adjustment    numeric(4,2),
  rank_in_city       integer,
  rank_in_category   integer,
  computed_at        timestamptz not null default now()
);

-- ── Indexes ───────────────────────────────────────────────────────────────
create index if not exists idx_waitlist_email       on waitlist(email);
create index if not exists idx_waitlist_referral    on waitlist(referral_code);
create index if not exists idx_places_city_cat      on places(city, category);
create index if not exists idx_reviews_place        on reviews(place_id);
create index if not exists idx_place_scores_rank    on place_scores(city, category, rank_in_category);

-- ── Row Level Security ────────────────────────────────────────────────────
alter table waitlist     enable row level security;
alter table places       enable row level security;
alter table reviewers    enable row level security;
alter table reviews      enable row level security;
alter table place_scores enable row level security;

-- Public can read places and scores
create policy "places_public_read"       on places       for select using (true);
create policy "place_scores_public_read" on place_scores for select using (true);

-- Waitlist: insert only via server (service role bypasses RLS)
create policy "waitlist_insert_anon" on waitlist for insert with check (true);
