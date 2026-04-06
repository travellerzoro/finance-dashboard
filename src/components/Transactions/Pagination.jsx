import { useApp } from "../../context/AppContext";
import Icon from "../ui/Icon";

export default function Pagination() {
  const { page, setPage, totalPages, filtered, PER_PAGE } = useApp();

  if (totalPages <= 1) return null;

  const start = (page - 1) * PER_PAGE + 1;
  const end   = Math.min(page * PER_PAGE, filtered.length);

  const btn = (active, disabled, onClick, children) => (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 32, height: 32, borderRadius: 8, border: "1px solid var(--border)",
        background: active ? "linear-gradient(135deg,var(--gold),var(--gold2))" : "var(--surf2)",
        color: active ? "#0a0f1e" : disabled ? "var(--muted)" : "var(--text)",
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "var(--font-head)", fontSize: 13, fontWeight: active ? 700 : 400,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all .2s", opacity: disabled ? 0.4 : 1,
      }}
    >
      {children}
    </button>
  );

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{
      padding: "14px 18px",
      borderTop: "1px solid var(--border)",
      display: "flex", alignItems: "center",
      justifyContent: "space-between", flexWrap: "wrap", gap: 10,
    }}>
      <span style={{ fontSize: 12, color: "var(--muted)" }}>
        Showing {start}–{end} of {filtered.length}
      </span>

      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {btn(false, page === 1, () => setPage((p) => p - 1), <Icon name="chevronLeft" size={14} />)}
        {pages.map((p) => btn(p === page, false, () => setPage(p), p))}
        {btn(false, page === totalPages, () => setPage((p) => p + 1), <Icon name="chevronRight" size={14} />)}
      </div>
    </div>
  );
}
