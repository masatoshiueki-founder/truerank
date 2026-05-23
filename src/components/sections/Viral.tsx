"use client";

import { useEffect, useRef } from "react";

export default function Viral() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 px-5"
      style={{
        background: `linear-gradient(135deg, var(--ink-deep) 0%, #1A2E4A 100%)`,
      }}
    >
      <div className="mx-auto text-center" style={{ maxWidth: "720px" }}>
        <div className="fade-up">
          <p
            className="text-sm font-semibold mb-4"
            style={{ color: "var(--accent)" }}
          >
            登録特典
          </p>
          <h2
            className="font-bold leading-tight mb-6"
            style={{
              fontSize: "clamp(26px, 3.6vw, 42px)",
              color: "#F4F1EA",
            }}
          >
            今登録すると、あなたの街の
            <br />
            本音 Top 10 を先行でお届け。
          </h2>
          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "#9BA8BA", maxWidth: "520px", margin: "0 auto 40px" }}
          >
            登録から24時間以内に、選んだ都市・ジャンルの「本音 Top 10」と
            「★4以上だけど地元では通われていない店」をメールでお届けします。
          </p>

          {/* 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              {
                icon: "🏆",
                title: "本音 Top 10",
                body: "あなたの街・ジャンルの地元スコア上位10店を先行公開",
              },
              {
                icon: "📉",
                title: "裏★1ランキング",
                body: "Google ★は高いのに本音スコアが低い店を透明性のために開示",
              },
              {
                icon: "🔗",
                title: "紹介で繰り上げ",
                body: "紹介リンクをシェアするたびに招待順が繰り上がります",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="rounded-[18px] p-5 text-left border"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderColor: "rgba(255,255,255,0.1)",
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                <p className="text-2xl mb-3">{card.icon}</p>
                <p
                  className="font-semibold text-sm mb-1.5"
                  style={{ color: "#F4F1EA" }}
                >
                  {card.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#9BA8BA" }}>
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-opacity hover:opacity-85"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--ink-deep)",
            }}
          >
            無料で登録する
          </a>
        </div>
      </div>
    </section>
  );
}
