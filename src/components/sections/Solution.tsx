"use client";

import { useEffect, useRef, useState } from "react";

const BEFORE_BARS = [
  { label: "旅行の人のレビュー", pct: 72, color: "var(--red)" },
  { label: "やらせ疑い", pct: 18, color: "#E0855A" },
  { label: "地元の人のレビュー", pct: 10, color: "var(--muted)" },
  { label: "SNSバズ期集中", pct: 64, color: "#C44545AA" },
];

const AFTER_BARS = [
  { label: "地元の人のレビュー ×2.4", pct: 88, color: "var(--green)" },
  { label: "信頼できるレビュー ×1.8", pct: 72, color: "#3DABA0" },
  { label: "やらせ判定を除外 −18%", pct: 0, color: "var(--muted)" },
  { label: "SNSバズ期を減衰 ×0.4", pct: 25, color: "var(--accent)" },
];

const BENEFITS = [
  {
    icon: "★",
    title: "本音スコア",
    body: "10点満点。地元の人と信頼できる人を重く見た指標。元の★との差分も必ず開示します。",
  },
  {
    icon: "📍",
    title: "地元の人の割合",
    body: "投稿履歴・行動パターンから、その街の常連かどうかを統計的に推定して表示します。",
  },
  {
    icon: "🛡",
    title: "信頼スコア",
    body: "レビュアー1人ひとりに採点。やらせや量産アカウントは自動で除外します。",
  },
  {
    icon: "📉",
    title: "偏りの調整",
    body: "SNSバズや季節イベントの一時的な影響を時間とともに弱め、長期の実力だけを残します。",
  },
];

function AnimatedBar({ pct, color, active }: { pct: number; color: string; active: boolean }) {
  return (
    <div
      className="h-2.5 rounded-full transition-all duration-[1200ms] ease-out"
      style={{
        width: active ? `${Math.max(pct, pct === 0 ? 0 : 4)}%` : "0%",
        backgroundColor: color,
        opacity: pct === 0 ? 0.3 : 1,
      }}
    />
  );
}

export default function Solution() {
  const ref = useRef<HTMLDivElement>(null);
  const [chartVisible, setChartVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            setChartVisible(true);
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
      id="solution"
      ref={ref}
      className="py-24 px-5"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="mx-auto" style={{ maxWidth: "1120px" }}>
        {/* Heading */}
        <div className="fade-up text-center mb-16">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent-deep)" }}>
            解決策
          </p>
          <h2
            className="font-bold leading-tight"
            style={{ fontSize: "clamp(28px, 4vw, 46px)", color: "var(--ink-deep)" }}
          >
            同じ★4.5 でも、中身は こんなに違う。
          </h2>
        </div>

        {/* Before / After chart */}
        <div className="fade-up grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Before */}
          <div
            className="rounded-[22px] p-6 border"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
          >
            <div className="flex items-baseline justify-between mb-5">
              <p className="font-semibold" style={{ color: "var(--ink)" }}>
                補正前（Google ★4.5）
              </p>
              <span className="text-sm font-bold" style={{ color: "var(--muted)" }}>
                ★4.5
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {BEFORE_BARS.map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--muted)" }}>
                    <span>{bar.label}</span>
                    <span>{bar.pct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full" style={{ backgroundColor: "var(--line)" }}>
                    <AnimatedBar pct={bar.pct} color={bar.color} active={chartVisible} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* After */}
          <div
            className="rounded-[22px] p-6 border"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
          >
            <div className="flex items-baseline justify-between mb-5">
              <p className="font-semibold" style={{ color: "var(--ink)" }}>
                補正後（本音スコア）
              </p>
              <span className="text-lg font-bold" style={{ color: "var(--accent-deep)" }}>
                5.7 / 10
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {AFTER_BARS.map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--muted)" }}>
                    <span>{bar.label}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full" style={{ backgroundColor: "var(--line)" }}>
                    <AnimatedBar pct={bar.pct} color={bar.color} active={chartVisible} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b, i) => (
            <div
              key={i}
              className="fade-up rounded-[22px] p-6 border flex flex-col gap-3"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div
                className="w-10 h-10 rounded-[10px] flex items-center justify-center text-xl"
                style={{ backgroundColor: "var(--accent-soft)" }}
              >
                {b.icon}
              </div>
              <p className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
                {b.title}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
