export type City =
  | "tokyo"
  | "osaka"
  | "kyoto"
  | "fukuoka"
  | "sapporo"
  | "nagoya"
  | "yokohama"
  | "sendai"
  | "hiroshima"
  | "other";

export type Category =
  | "ramen"
  | "cafe"
  | "sushi"
  | "izakaya"
  | "yakiniku"
  | "italian"
  | "soba_udon"
  | "bread_cake"
  | "sweets"
  | "bar_wine"
  | "teishoku"
  | "other";

export const CITY_LABELS: Record<City, string> = {
  tokyo:     "東京",
  osaka:     "大阪",
  kyoto:     "京都",
  fukuoka:   "福岡",
  sapporo:   "札幌",
  nagoya:    "名古屋",
  yokohama:  "横浜",
  sendai:    "仙台",
  hiroshima: "広島",
  other:     "その他",
};

export const CATEGORY_LABELS: Record<Category, string> = {
  ramen:     "ラーメン",
  cafe:      "カフェ",
  sushi:     "寿司",
  izakaya:   "居酒屋",
  yakiniku:  "焼肉",
  italian:   "イタリアン",
  soba_udon: "そば・うどん",
  bread_cake:"パン・ケーキ",
  sweets:    "スイーツ",
  bar_wine:  "バー・ワイン",
  teishoku:  "定食・ごはん",
  other:     "その他",
};

export interface WaitlistEntry {
  id: string;
  email: string;
  interests: string[];
  city: string;
  referral_code: string;
  referred_by?: string;
  position?: number;
  created_at: string;
}

export interface Place {
  id: string;
  name: string;
  city: City;
  category: Category;
  price_range: 1 | 2 | 3 | 4;
  raw_google_rating?: number;
  raw_tabelog_rating?: number;
}

export interface PlaceScore {
  place_id: string;
  truerank_score: number;
  locality_ratio: number;
  trust_avg: number;
  bias_adjustment: number;
  rank_in_city: number;
  rank_in_category: number;
  computed_at: string;
}

export interface RankedPlace extends Place {
  score: PlaceScore;
}

/* Demo / sample data shape (for LP) */
export interface SampleRankItem {
  rank: number | "-";
  name: string;
  truescoreTarget: number;
  localityPct: number;
  trust: number;
  adjustment: number;
  rawStar: number;
  isLast?: boolean;
}
