"use client";

import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 border-b"
      style={{
        backgroundColor: "var(--bg)",
        borderColor: "var(--line)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between h-16 px-5"
        style={{ maxWidth: "1120px" }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: "var(--ink)", color: "var(--accent)" }}
          >
            TR
          </div>
          <span
            className="font-semibold tracking-tight text-base"
            style={{ color: "var(--ink)" }}
          >
            TrueRank
          </span>
        </Link>

        {/* Anchor links */}
        <div
          className="hidden md:flex items-center gap-7 text-sm font-medium"
          style={{ color: "var(--muted)" }}
        >
          <a
            href="#problem"
            className="transition-colors hover:text-[var(--ink)]"
          >
            問題
          </a>
          <a
            href="#solution"
            className="transition-colors hover:text-[var(--ink)]"
          >
            解決策
          </a>
          <a
            href="#how"
            className="transition-colors hover:text-[var(--ink)]"
          >
            仕組み
          </a>
          <a
            href="#faq"
            className="transition-colors hover:text-[var(--ink)]"
          >
            FAQ
          </a>
        </div>

        {/* CTA */}
        <a
          href="#register"
          className="text-sm font-semibold px-5 py-2 rounded-full transition-opacity hover:opacity-85"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--ink-deep)",
          }}
        >
          早期アクセスを登録
        </a>
      </div>
    </nav>
  );
}
