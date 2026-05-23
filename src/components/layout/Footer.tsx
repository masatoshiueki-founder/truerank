export default function Footer() {
  return (
    <footer
      className="py-12 px-5 border-t"
      style={{ backgroundColor: "var(--bg)", borderColor: "var(--line)" }}
    >
      <div
        className="mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ maxWidth: "1120px" }}
      >
        {/* Logo mark */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{ backgroundColor: "var(--ink)", color: "var(--accent)" }}
          >
            TR
          </div>
          <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
            TrueRank
          </span>
        </div>

        <p className="text-xs" style={{ color: "var(--muted)" }}>
          本音で選ぶ、グルメランキング
        </p>

        <div className="flex items-center gap-5 text-xs" style={{ color: "var(--muted)" }}>
          <a href="#" className="hover:text-[var(--ink)] transition-colors">
            プライバシーポリシー
          </a>
          <a href="#" className="hover:text-[var(--ink)] transition-colors">
            利用規約
          </a>
          <span>© 2026 TrueRank</span>
        </div>
      </div>
    </footer>
  );
}
