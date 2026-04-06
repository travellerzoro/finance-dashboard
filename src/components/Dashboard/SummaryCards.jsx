import { useApp } from "../../context/AppContext";
import { useWindowSize } from "../../hooks/useWindowSize";
import { fmtShort } from "../../utils/formatters";
import Icon from "../ui/Icon";

const CARDS = [
  { key: "balance",     label: "Total Balance",  icon: "wallet",      topColor: "linear-gradient(90deg,#f59e0b,#fbbf24)", iconBg: "rgba(245,158,11,.14)", color: "#f59e0b", change: "+12.4%", up: true  },
  { key: "income",      label: "Total Income",   icon: "trending",    topColor: "linear-gradient(90deg,#10b981,#34d399)", iconBg: "rgba(16,185,129,.14)", color: "#10b981", change: "+18.2%", up: true  },
  { key: "expenses",    label: "Total Expenses", icon: "sortDown",    topColor: "linear-gradient(90deg,#ef4444,#f87171)", iconBg: "rgba(239,68,68,.14)",  color: "#ef4444", change: "-3.7%",  up: false },
  { key: "savingsRate", label: "Savings Rate",   icon: "check",       topColor: "linear-gradient(90deg,#3b82f6,#60a5fa)", iconBg: "rgba(59,130,246,.14)", color: "#3b82f6", change: "+5.1%",  up: true, pct: true },
];

export default function SummaryCards() {
  const { stats } = useApp();
  const { isMobile } = useWindowSize();

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4,1fr)",
      gap: isMobile ? 10 : 18,
      marginBottom: isMobile ? 14 : 24,
    }}>
      {CARDS.map((c, i) => {
        const raw = stats[c.key];
        const val = c.pct ? `${raw}%` : fmtShort(raw);

        return (
          <div
            key={c.key}
            className={`card slide-up stagger-${i + 1}`}
            style={{
              padding: isMobile ? "14px 14px" : "20px 22px",
              cursor: "default",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Top gradient bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 3,
              background: c.topColor, borderRadius: "16px 16px 0 0",
            }} />

            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: isMobile ? 10 : 14 }}>
              <span style={{
                fontSize: isMobile ? 9 : 11, textTransform: "uppercase",
                letterSpacing: "1.5px", color: "var(--muted)", fontWeight: 500, lineHeight: 1.3,
              }}>
                {c.label}
              </span>
              <div style={{
                width: isMobile ? 28 : 34, height: isMobile ? 28 : 34,
                borderRadius: 9, background: c.iconBg,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Icon name={c.icon} size={isMobile ? 14 : 17} color={c.color} />
              </div>
            </div>

            <div style={{
              fontFamily: "var(--font-head)",
              fontSize: isMobile ? 20 : 26,
              fontWeight: 800,
              letterSpacing: "-0.5px",
              color: "var(--text)",
              animation: "countUp 0.5s ease both",
            }}>
              {val}
            </div>

            <div style={{
              display: "inline-flex", alignItems: "center", gap: 4,
              fontSize: isMobile ? 10 : 11, fontWeight: 600,
              padding: "3px 8px", borderRadius: 20, marginTop: 7,
              background: c.up ? "rgba(16,185,129,.13)" : "rgba(239,68,68,.11)",
              color: c.up ? "var(--green)" : "var(--red)",
            }}>
              {c.up ? "▲" : "▼"} {c.change} vs last month
            </div>
          </div>
        );
      })}
    </div>
  );
}
