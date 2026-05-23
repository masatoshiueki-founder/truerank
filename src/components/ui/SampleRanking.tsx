"use client";

import { useEffect, useRef, useState } from "react";

const SAMPLE_DATA = [
  {
    rank: 1,
    name: "中華そば ありがとう軒",
    truescoreTarget: 9.4,
    localityPct: 82,
    trust: 94,
    adjustment: +0.6,
    rawStar: 3.8,
  },
  {
    rank: 2,
    name: "麺屋 こころや",
    truescoreTarget: 8.9,
    localityPct: 71,
    trust: 88,
    adjustment: +0.3,
    rawStar: 4.2,
  },
  {
    rank: 3,
    name: "スパイス堂 本店",
    truescoreTarget: 8.2,
    localityPct: 64,
    trust: 81,
    adjustment: 0.0,
    rawStar: 4.0,
  },
  {
    rank: "-" as const,
    name: "バズ亭 架空店",
    truescoreTarget: 5.7,
    localityPct: 8,
    trust: 42,
    adjustment: -2.1,
    rawStar: 4.6,
    isLast: true,
  },
];

type Tab = "truerank" | "google";

function useCountUp(target: number, active: boolean, duration = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((target * eased).toFixed(1)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return value;
}

function ScoreCell({ target, active }: { target: number; active: boolean }) {
  const val = useCountUp(target, active);
  return <>{val.toFixed(1)}</>;
}

export default function SampleRanking() {
  const [tab, setTab] = useState<Tab>("truerank");
  const [visible, setVisible] = useState(false);
  const [rowsVisible, setRowsVisible] = useState<boolean[]>([false, false, false, false]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          // Stagger rows by 100ms
          SAMPLE_DATA.forEach((_, i) => {
            setTimeout(() => {
              setRowsVisible((prev) => {
                const next = [...prev];
                next[i] = true;
                return next;
              });
            }, i * 100);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative rounded-[22px] overflow-hidden shadow-xl border"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--line)",
      }}
    >
      {/* Sample badge */}
      <div
        className="absolute top-3 right-3 z-10 text-[10px] font-semibold px-2 py-1 rounded-full border"
        style={{
          backgroundColor: "var(--accent-soft)",
          borderColor: "var(--accent)",
          color: "var(--accent-deep)",
        }}
      >
        サンプル表示
      </div>

      {/* Card header */}
      <div
        className="px-5 pt-5 pb-4 border-b"
        style={{ borderColor: "var(--line)" }}
      >
        <p className="text-xs font-medium" style={{ color: "var(--muted)" }}>
          架空の街 · ラーメン
        </p>
        <div className="flex items-baseline justify-between mt-1">
          <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
            本音スコア · デモプレビュー
          </p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            レビュー 12,431件
          </p>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 mt-3 p-0.5 rounded-lg w-fit"
          style={{ backgroundColor: "var(--bg)" }}
        >
          {(["truerank", "google"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="text-xs font-medium px-3 py-1.5 rounded-md transition-all"
              style={
                tab === t
                  ? {
                      backgroundColor: "var(--surface)",
                      color: "var(--ink)",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                    }
                  : { color: "var(--muted)" }
              }
            >
              {t === "truerank" ? "本音スコア" : "Google ★"}
            </button>
          ))}
        </div>
      </div>

      {/* Ranking rows */}
      <div className="divide-y" style={{ borderColor: "var(--line)" }}>
        {SAMPLE_DATA.map((item, i) => {
          const isFirst = item.rank === 1;
          const isLast = !!item.isLast;
          return (
            <div
              key={i}
              className="flex items-center gap-4 px-5 py-4 transition-all duration-500"
              style={{
                opacity: rowsVisible[i] ? 1 : 0,
                transform: rowsVisible[i] ? "none" : "translateY(12px)",
                backgroundColor: isLast
                  ? "rgba(196,69,69,0.04)"
                  : isFirst
                  ? "rgba(232,181,60,0.06)"
                  : "transparent",
              }}
            >
              {/* Rank */}
              <div
                className="w-6 text-center text-sm font-bold shrink-0"
                style={{
                  color: isFirst ? "var(--accent)" : isLast ? "var(--muted)" : "var(--ink-soft)",
                }}
              >
                {item.rank === "-" ? "—" : `#${item.rank}`}
              </div>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-semibold truncate ${isFirst ? "shimmer-gold" : ""}`}
                  style={isFirst ? {} : { color: "var(--ink)" }}
                >
                  {item.name}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  地元 {item.localityPct}% · 信頼 {item.trust}
                </p>
              </div>

              {/* Score */}
              <div className="text-right shrink-0">
                {tab === "truerank" ? (
                  <>
                    <p
                      className="text-lg font-bold tabular-nums"
                      style={{ color: isLast ? "var(--red)" : isFirst ? "var(--accent-deep)" : "var(--ink)" }}
                    >
                      <ScoreCell target={item.truescoreTarget} active={visible} />
                    </p>
                    <p className="text-[10px]" style={{ color: "var(--muted)" }}>
                      元 ★{item.rawStar}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-lg font-bold tabular-nums" style={{ color: "var(--ink)" }}>
                      ★{item.rawStar}
                    </p>
                    <p className="text-[10px]" style={{ color: "var(--muted)" }}>
                      本音 {item.truescoreTarget}
                    </p>
                  </>
                )}
              </div>

              {/* Adjustment badge */}
              <div
                className="text-xs font-semibold px-2 py-0.5 rounded-full shrink-0"
                style={{
                  backgroundColor:
                    item.adjustment > 0
                      ? "rgba(47,125,90,0.1)"
                      : item.adjustment < 0
                      ? "rgba(196,69,69,0.1)"
                      : "var(--bg)",
                  color:
                    item.adjustment > 0
                      ? "var(--green)"
                      : item.adjustment < 0
                      ? "var(--red)"
                      : "var(--muted)",
                }}
              >
                {item.adjustment > 0 ? `+${item.adjustment}` : item.adjustment === 0 ? "±0.0" : item.adjustment}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div
        className="px-5 py-3 text-[11px] border-t"
        style={{ color: "var(--muted)", borderColor: "var(--line)", backgroundColor: "var(--bg)" }}
      >
        ※ 架空データによるデモ表示です。実在の店舗・レビューとは関係ありません。
      </div>
    </div>
  );
}
