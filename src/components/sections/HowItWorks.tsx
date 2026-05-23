"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    num: "01",
    title: "レビューを集める",
    body: "Google マップ・食べログ・Retty などから公開されている口コミを匿名で収集します。個人を特定する情報は最初から取得しません。",
    icon: "🔍",
  },
  {
    num: "02",
    title: "1件ごとに採点する",
    body: "投稿履歴から「地元度」「信頼度」を推定し、SNSバズ期かどうかも判定。やらせ判定されたレビューは重みをゼロにします。",
    icon: "⚖️",
  },
  {
    num: "03",
    title: "本音で並べ替える",
    body: "重みつき平均を計算して 10点満点の本音スコアに変換。街・ジャンル別に毎日更新します。補正の根拠は全店舗で常に開示します。",
    icon: "📊",
  },
];

export default function HowItWorks() {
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
      id="how"
      ref={ref}
      className="py-24 px-5"
      style={{ backgroundColor: "var(--surface)" }}
    >
      <div className="mx-auto" style={{ maxWidth: "1120px" }}>
        <div className="fade-up text-center mb-16">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent-deep)" }}>
            仕組み
          </p>
          <h2
            className="font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 46px)", color: "var(--ink-deep)" }}
          >
            仕組みは、3ステップだけ。
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px"
            style={{ backgroundColor: "var(--line-strong)" }}
          />

          {STEPS.map((step, i) => (
            <div
              key={i}
              className="fade-up flex flex-col items-center text-center gap-5"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Icon circle */}
              <div
                className="relative w-24 h-24 rounded-full flex items-center justify-center text-3xl shadow-sm border"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--line-strong)",
                  zIndex: 1,
                }}
              >
                {step.icon}
                {/* Step number */}
                <div
                  className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--ink-deep)",
                  }}
                >
                  {step.num}
                </div>
              </div>

              <div>
                <p className="font-semibold text-base mb-2" style={{ color: "var(--ink)" }}>
                  {step.title}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-soft)", maxWidth: "280px", margin: "0 auto" }}
                >
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
