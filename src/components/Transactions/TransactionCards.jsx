import { useApp } from "../../context/AppContext";
import { fmtShort } from "../../utils/formatters";
import { CATEGORY_COLORS } from "../../data/mockData";

export default function TransactionCards() {
  const { paginated, isAdmin, openEdit, deleteTxn } = useApp();

  if (paginated.length === 0) return null;

  return (
    <div>
      {paginated.map((t) => {
        const catColor = CATEGORY_COLORS[t.category] || "#64748b";
        return (
          <div
            key={t.id}
            style={{ padding: "13px 16px", borderBottom: "1px solid var(--border)" }}
          >
            {/* Top row */}
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: isAdmin ? 9 : 0 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `${catColor}22`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15, fontWeight: 700,
                color: t.type === "income" ? "var(--green)" : "var(--red)",
              }}>
                {t.type === "income" ? "↑" : "↓"}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {t.description}
                </div>
                <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 1 }}>
                  {t.date}
                </div>
              </div>

              <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: t.type === "income" ? "var(--green)" : "var(--red)", flexShrink: 0 }}>
                {t.type === "income" ? "+" : "−"}{fmtShort(t.amount)}
              </div>
            </div>

            {/* Bottom row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: 47 }}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                padding: "2px 9px", borderRadius: 20,
                fontSize: 10, fontWeight: 500,
                background: `${catColor}22`, color: catColor,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: catColor }} />
                {t.category}
              </span>

              {isAdmin && (
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    onClick={() => openEdit(t)}
                    style={{ background: "var(--surf2)", border: "1px solid var(--border)", borderRadius: 7, padding: "3px 10px", color: "var(--muted2)", cursor: "pointer", fontSize: 11, fontFamily: "var(--font-body)" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTxn(t.id)}
                    style={{ background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 7, padding: "3px 10px", color: "var(--red)", cursor: "pointer", fontSize: 11, fontFamily: "var(--font-body)" }}
                  >
                    Del
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
