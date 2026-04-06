import { useApp } from "../../context/AppContext";
import { useWindowSize } from "../../hooks/useWindowSize";
import { fmtShort } from "../../utils/formatters";
import { TREND_DATA } from "../../data/mockData";

export default function KeyInsights() {
  const { stats, catData } = useApp();
  const { isMobile } = useWindowSize();

  const topCat  = catData[0];
  const cur     = TREND_DATA[TREND_DATA.length - 1];
  const prev    = TREND_DATA[TREND_DATA.length - 2];
  const iGrowth = prev ? (((cur.income - prev.income) / prev.income) * 100).toFixed(1) : 0;

  const insights = [
    {
      icon: "🏆",
      bg: "rgba(245,158,11,0.15)",
      label: "Top Expense Category",
      value: topCat?.name || "—",
      desc: topCat
        ? `${fmtShort(topCat.value)} — ${((topCat.value / stats.expenses) * 100).toFixed(1)}% of expenses`
        : "No expense data",
    },
    {
      icon: "📈",
      bg: "rgba(16,185,129,0.15)",
      label: "Income Growth (MoM)",
      value: `${iGrowth >= 0 ? "+" : ""}${iGrowth}%`,
      desc: "March → April month-over-month change",
    },
    {
      icon: "💰",
      bg: "rgba(59,130,246,0.15)",
      label: "Savings Rate",
      value: `${stats.savingsRate}%`,
      desc: "Industry benchmark is 20% — you're ahead!",
    },
    {
      icon: "🎯",
      bg: "rgba(139,92,246,0.15)",
      label: "Net Worth Delta",
      value: fmtShort(stats.balance),
      desc: "Total income minus all expenses recorded",
    },
    {
      icon: "📅",
      bg: "rgba(6,182,212,0.15)",
      label: "Best Month",
      value: TREND_DATA.reduce((a, b) => (a.balance > b.balance ? a : b)).month,
      desc: `Highest net balance: ${fmtShort(Math.max(...TREND_DATA.map((d) => d.balance)))}`,
    },
    {
      icon: "⚡",
      bg: "rgba(249,115,22,0.15)",
      label: "Total Transactions",
      value: String(useApp().txns.length),
      desc: "Across all categories and periods",
    },
  ];

  return (
    <div className="card" style={{ padding: isMobile ? "16px 14px" : "22px 20px" }}>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
        Key Insights
      </h3>
      <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 18 }}>AI-powered financial observations</p>

      {insights.map((ins, i) => (
        <div
          key={i}
          style={{
            display: "flex", alignItems: "flex-start", gap: 13,
            padding: "13px 0",
            borderBottom: i < insights.length - 1 ? "1px solid var(--border)" : "none",
          }}
        >
          <div style={{
            width: 38, height: 38, borderRadius: 11, background: ins.bg,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, flexShrink: 0,
          }}>
            {ins.icon}
          </div>
          <div>
            <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>{ins.label}</div>
            <div style={{ fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", margin: "3px 0" }}>{ins.value}</div>
            <div style={{ fontSize: 11, color: "var(--muted2)" }}>{ins.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
