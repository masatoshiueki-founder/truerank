"use client";

import { useEffect, useRef, useState } from "react";

const FAQS = [
  {
    q: "いつ使えるようになりますか？",
    a: "2026年秋ごろ、登録順にご招待する予定です。最初のクローズドベータ枠は3,000名を予定しています。",
  },
  {
    q: "「地元の人」かどうかは、どうやって見分けているのですか？",
    a: "公開されている投稿履歴をもとに、そのエリアでの投稿頻度・平日夜の投稿割合・行動範囲の集中度などから統計的に推定します。個人を特定する情報は保持しません。",
  },
  {
    q: "やらせ投稿は、どうやって見抜くのですか？",
    a: "似た文体の連投・不自然なタイミング・極端な★分布・同一クラスターからの集中など、複数のシグナルを組み合わせて判定します。判定理由は店舗詳細で開示します。",
  },
  {
    q: "どのジャンル・都市に対応していますか？",
    a: "ローンチはラーメン・カフェ・居酒屋を中心に、東京・大阪・京都・福岡の4都市から始める予定です。登録時に希望する都市・ジャンルをお教えください。",
  },
  {
    q: "店舗オーナーです。掲載の修正や停止はできますか？",
    a: "オーナー認証フロー（電話番号・郵送確認）を準備中です。認証後は、スコアの内訳閲覧・やらせ判定への異議申立・営業時間や写真の修正提案ができるようになります。",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b"
      style={{ borderColor: "var(--line)" }}
    >
      <button
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
          {q}
        </span>
        <span
          className="mt-0.5 shrink-0 text-lg leading-none transition-transform duration-200"
          style={{
            color: "var(--accent-deep)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "200px" : "0px", opacity: open ? 1 : 0 }}
      >
        <p
          className="pb-5 text-sm leading-relaxed"
          style={{ color: "var(--ink-soft)" }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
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
      id="faq"
      ref={ref}
      className="py-24 px-5"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="mx-auto" style={{ maxWidth: "720px" }}>
        <div className="fade-up text-center mb-12">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent-deep)" }}>
            よくある質問
          </p>
          <h2
            className="font-bold"
            style={{ fontSize: "clamp(24px, 3.5vw, 40px)", color: "var(--ink-deep)" }}
          >
            FAQ
          </h2>
        </div>

        <div className="fade-up">
          {FAQS.map((item, i) => (
            <FAQItem key={i} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
