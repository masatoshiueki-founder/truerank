"use client";

import { useEffect, useRef } from "react";

const REVIEW_CARDS = [
  {
    icon: "✈️",
    label: "旅行の高評価",
    badge: "初投稿 · 出張中 · ★5",
    badgeColor: "var(--accent)",
    author: "ゆたかさん",
    detail: "初投稿・2週間前・★5 · 出張で初訪問",
    body: "出張で初めて伺いましたが、本当に感動！スタッフさんも親切で、また来たいと思います。",
    note: "出張中の初見レビューが高評価に偏りがち",
    noteColor: "var(--accent-deep)",
  },
  {
    icon: "⚠️",
    label: "やらせ・身内評価",
    badge: "同週4件 · 類似文体23件",
    badgeColor: "var(--red)",
    author: "ミシュラン好き",
    detail: "同週4件投稿・類似文体23件 · ★5",
    body: "最高でした！スタッフさんの対応も丁寧で、料理のクオリティも申し分なかったです。",
    note: "同一クラスターからの連投を検出",
    noteColor: "var(--red)",
  },
  {
    icon: "📱",
    label: "SNSバズ",
    badge: "開店3ヶ月 · 1,200件集中",
    badgeColor: "var(--green)",
    author: "かなちゃん",
    detail: "開店3ヶ月 · バズ期に1,200件集中 · ★4",
    body: "TikTokでバズってたので試しに伺いました！雰囲気が最高でした。",
    note: "開店直後のSNS拡散期にレビューが集中",
    noteColor: "var(--green)",
  },
];

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="problem"
      ref={ref}
      className="py-24 px-5"
      style={{ backgroundColor: "var(--surface)" }}
    >
      <div className="mx-auto" style={{ maxWidth: "1120px" }}>
        <div className="fade-up text-center mb-16">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent-deep)" }}>
            問題
          </p>
          <h2
            className="font-bold leading-tight"
            style={{ fontSize: "clamp(28px, 4vw, 46px)", color: "var(--ink-deep)" }}
          >
            ★4.5 だったのに、いまいちだったこと、<br className="hidden sm:block" />
            ありませんか。
          </h2>
          <p
            className="mt-4 mx-auto text-base"
            style={{ color: "var(--ink-soft)", maxWidth: "520px", lineHeight: 1.8 }}
          >
            レビューの平均★は、もう信用できる数字ではなくなっています。
            同じ★4.5 でも、中身は店ごとにまったく違います。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEW_CARDS.map((card, i) => (
            <div
              key={i}
              className="fade-up rounded-[22px] p-6 border flex flex-col gap-4"
              style={{
                backgroundColor: "var(--bg)",
                borderColor: "var(--line)",
                transitionDelay: `${i * 120}ms`,
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-lg mb-1">{card.icon}</p>
                  <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                    {card.label}
                  </p>
                </div>
                <span
                  className="text-[10px] font-semibold px-2 py-1 rounded-full border shrink-0"
                  style={{
                    borderColor: card.badgeColor,
                    color: card.badgeColor,
                    backgroundColor: `${card.badgeColor}18`,
                  }}
                >
                  {card.badge}
                </span>
              </div>

              {/* Mock review */}
              <div
                className="rounded-[14px] p-4 border text-sm leading-relaxed"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line)",
                  color: "var(--ink-soft)",
                }}
              >
                <p
                  className="text-xs font-medium mb-2"
                  style={{ color: "var(--muted)" }}
                >
                  {card.detail}
                </p>
                <p>「{card.body}」</p>
              </div>

              {/* Detection note */}
              <div
                className="flex items-start gap-2 text-xs"
                style={{ color: card.noteColor }}
              >
                <span className="mt-0.5 shrink-0">▶</span>
                <span>{card.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
