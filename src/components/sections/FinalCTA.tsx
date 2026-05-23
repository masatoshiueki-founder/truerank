"use client";

import { useEffect, useRef } from "react";
import WaitlistForm from "@/components/ui/WaitlistForm";

export default function FinalCTA() {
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
      id="register"
      ref={ref}
      className="py-24 px-5"
      style={{ backgroundColor: "var(--surface)" }}
    >
      <div className="mx-auto text-center" style={{ maxWidth: "640px" }}>
        <div className="fade-up mb-6">
          <h2
            className="font-bold leading-tight"
            style={{
              fontSize: "clamp(32px, 5vw, 60px)",
              color: "var(--ink-deep)",
            }}
          >
            ★じゃなく、<br />
            <span style={{ color: "var(--accent-deep)" }}>本音</span>で選ぼう。
          </h2>
        </div>
        <p
          className="fade-up text-base mb-10 leading-relaxed"
          style={{ color: "var(--ink-soft)" }}
        >
          登録は無料。2026年秋のクローズドベータ開始時に、
          登録順にご招待します。
        </p>
        <div className="fade-up text-left">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
