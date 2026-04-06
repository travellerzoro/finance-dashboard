import { useApp } from "../../context/AppContext";
import { useWindowSize } from "../../hooks/useWindowSize";
import { fmtShort } from "../../utils/formatters";
import { CATEGORY_COLORS } from "../../data/mockData";
import Icon from "../ui/Icon";

export default function RecentActivity() {
  const { txns, goTab } = useApp();
  const { isMobile } = useWindowSize();
  const recent = txns.slice(0, 7);

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        padding: "18px 20px",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)" }}>
            Recent Activity
          </h3>
          <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Latest transactions</p>
        </div>
        <button
          onClick={() => goTab("transactions")}
          style={{
            display: "flex", alignItems: "center", gap: 5,
            background: "none", border: "none", color: "var(--gold)",
            cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "var(--font-body)",
          }}
        >
          View all <Icon name="arrow" size={13} color="var(--gold)" />
        </button>
      </div>

      {/* List */}
      <div style={{ overflowY: "auto", maxHeight: isMobile ? 260 : 340 }}>
        {recent.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--muted)" }}>
            No transactions yet
          </div>
        ) : (
          recent.map((t) => {
            const catColor = CATEGORY_COLORS[t.category] || "var(--slate)";
            return (
              <div
                key={t.id}
                style={{
                  display: "flex", alignItems: "center",
                  padding: "11px 20px", gap: 12,
                  borderBottom: "1px solid var(--border)",
                  transition: "background .15s", cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surf2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {/* Icon */}
                <div style={{
                  width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                  background: `${catColor}22`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 15, fontWeight: 700,
                  color: t.type === "income" ? "var(--green)" : "var(--red)",
                }}>
                  {t.type === "income" ? "↑" : "↓"}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 13, fontWeight: 500, color: "var(--text)",
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  }}>
                    {t.description}
                  </div>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 1 }}>
                    {t.date} · {t.category}
                  </div>
                </div>

                {/* Amount */}
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600,
                  color: t.type === "income" ? "var(--green)" : "var(--red)",
                  whiteSpace: "nowrap", flexShrink: 0,
                }}>
                  {t.type === "income" ? "+" : "−"}{fmtShort(t.amount)}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
