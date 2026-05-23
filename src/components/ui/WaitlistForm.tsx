"use client";

import { useState, useEffect } from "react";
import { registerWaitlist } from "@/actions/waitlist";
import { CITY_LABELS, CATEGORY_LABELS, type City, type Category } from "@/types";

const CITIES = Object.keys(CITY_LABELS) as City[];
const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [city, setCity] = useState<City | "">("");
  const [interests, setInterests] = useState<string[]>([]);
  const [customInterest, setCustomInterest] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referralCode, setReferralCode] = useState("");

  // Read ref from query string
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) sessionStorage.setItem("tr_ref", ref);
  }, []);

  const toggleInterest = (cat: string) => {
    setInterests((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMsg("");

    const allInterests = [...interests];
    if (customInterest.trim()) allInterests.push(customInterest.trim());

    const referredBy = sessionStorage.getItem("tr_ref") ?? undefined;

    const result = await registerWaitlist({
      email,
      interests: allInterests,
      city,
      referredBy,
    });

    if (result.success) {
      setStatus("success");
      if (result.referralCode) setReferralCode(result.referralCode);
    } else {
      setStatus("error");
      setErrorMsg(result.error ?? "登録に失敗しました。");
    }
  };

  if (status === "success") {
    const refUrl = referralCode
      ? `${typeof window !== "undefined" ? window.location.origin : ""}/?ref=${referralCode}`
      : null;

    return (
      <div
        className="rounded-[14px] p-6 border"
        style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ backgroundColor: "var(--green)", color: "#fff" }}
          >
            ✓
          </div>
          <p className="font-semibold" style={{ color: "var(--ink)" }}>
            ご登録ありがとうございます
          </p>
        </div>
        <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
          クローズドベータ（2026年秋予定）の開始時に、登録順にご招待いたします。
        </p>
        {refUrl && (
          <div className="mt-5">
            <p className="text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>
              紹介リンクをシェアすると、招待順が繰り上がります
            </p>
            <div
              className="flex items-center gap-2 rounded-lg p-2.5 border text-xs font-mono break-all"
              style={{ backgroundColor: "var(--bg)", borderColor: "var(--line)", color: "var(--ink-soft)" }}
            >
              <span className="flex-1">{refUrl}</span>
              <button
                onClick={() => navigator.clipboard.writeText(refUrl)}
                className="shrink-0 text-xs px-2 py-1 rounded font-sans"
                style={{ backgroundColor: "var(--line)", color: "var(--ink)" }}
              >
                コピー
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      {/* Email */}
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="メールアドレスを入力"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === "loading"}
          className="flex-1 rounded-full px-5 py-3 text-sm outline-none border transition-colors focus:border-[var(--accent)]"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line-strong)",
            color: "var(--ink)",
          }}
        />
        <button
          type="submit"
          disabled={status === "loading" || !email}
          className="shrink-0 px-6 py-3 rounded-full text-sm font-semibold transition-opacity disabled:opacity-50"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--ink-deep)",
          }}
        >
          {status === "loading" ? "送信中..." : "登録する"}
        </button>
      </div>

      {/* City select */}
      <select
        value={city}
        onChange={(e) => setCity(e.target.value as City)}
        className="rounded-[14px] px-4 py-2.5 text-sm border outline-none"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
          color: city ? "var(--ink)" : "var(--muted)",
        }}
      >
        <option value="">気になる都市を選ぶ（任意）</option>
        {CITIES.map((c) => (
          <option key={c} value={c}>
            {CITY_LABELS[c]}
          </option>
        ))}
      </select>

      {/* Interest chips */}
      <div>
        <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>
          気になるジャンル（任意・複数可）
        </p>
        <div className="flex flex-wrap gap-2">
          {(showMore ? CATEGORIES : CATEGORIES.slice(0, 6)).map((cat) => {
            const active = interests.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleInterest(cat)}
                className="text-xs px-3 py-1.5 rounded-full border transition-all"
                style={
                  active
                    ? {
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent)",
                        color: "var(--accent-deep)",
                        fontWeight: 600,
                      }
                    : {
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--line)",
                        color: "var(--muted)",
                      }
                }
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setShowMore((v) => !v)}
            className="text-xs px-3 py-1.5 rounded-full border"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
          >
            {showMore ? "閉じる" : "もっと見る"}
          </button>
        </div>
      </div>

      {/* Error */}
      {status === "error" && (
        <p className="text-sm" style={{ color: "var(--red)" }}>
          {errorMsg}
        </p>
      )}
    </form>
  );
}
