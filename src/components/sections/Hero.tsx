"use client";

import { useEffect, useRef, useState } from "react";
import WaitlistForm from "@/components/ui/WaitlistForm";
import SampleRanking from "@/components/ui/SampleRanking";

const HERO_COPIES = {
  stars: {
    title: "その★4.5、本当ですか？",
    sub: "観光客の高評価、業者のやらせ、SNSバズで跳ね上がる★——それらをAIで取り除いて、「その街の人が、本当に通っている店」だけを並べ替える、新しいグルメランキングです。",
  },
  honne: {
    title: "本音だけ、並べてみた。",
    sub: "★じゃなく、「その街の人がどう思っているか」だけを集めて、本音スコアとして並べ替えました。",
  },
  hype: {
    title: "バズも、★も、ひとまず疑う。",
    sub: "SNSで話題の店、実は地元の人は誰も行っていない——そういう「見えない差」を、数字にしました。",
  },
  local: {
    title: "地元の人が、本当に通う一軒を。",
    sub: "★の数ではなく、その街に住んでいる人の本音だけを集めました。",
  },
};

type CopyKey = keyof typeof HERO_COPIES;

interface HeroProps {
  copyKey?: CopyKey;
}

export default function Hero({ copyKey = "stars" }: HeroProps) {
  const copy = HERO_COPIES[copyKey];
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Small stagger entrance
    const children = el.querySelectorAll<HTMLElement>(".hero-fade");
    children.forEach((child, i) => {
      child.style.opacity = "0";
      child.style.transform = "translateY(20px)";
      setTimeout(() => {
        child.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        child.style.opacity = "1";
        child.style.transform = "translateY(0)";
      }, 100 + i * 120);
    });
  }, []);

  return (
    <section
      ref={ref}
      className="pt-32 pb-24 px-5"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div
        className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
        style={{ maxWidth: "1120px" }}
      >
        {/* Left: copy + form */}
        <div className="flex flex-col gap-8">
          {/* Badge */}
          <div className="hero-fade">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border"
              style={{
                color: "var(--accent-deep)",
                borderColor: "var(--accent)",
                backgroundColor: "var(--accent-soft)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              早期アクセス受付中
            </span>
          </div>

          {/* Title */}
          <h1
            className="hero-fade font-bold leading-tight tracking-tight"
            style={{
              fontSize: "clamp(36px, 5.5vw, 68px)",
              color: "var(--ink-deep)",
            }}
          >
            {copy.title}
          </h1>

          {/* Tagline */}
          <p
            className="hero-fade text-base leading-relaxed"
            style={{
              color: "var(--ink-soft)",
              maxWidth: "480px",
              fontSize: "clamp(15px, 1.5vw, 17px)",
            }}
          >
            {copy.sub}
          </p>

          {/* Form */}
          <div className="hero-fade">
            <WaitlistForm />
          </div>

          {/* Social proof note */}
          <p
            className="hero-fade text-xs"
            style={{ color: "var(--muted)" }}
          >
            登録は無料。クローズドベータは2026年秋に招待順に開放します。
          </p>
        </div>

        {/* Right: sample ranking card */}
        <div className="hero-fade">
          <SampleRanking />
        </div>
      </div>
    </section>
  );
}
