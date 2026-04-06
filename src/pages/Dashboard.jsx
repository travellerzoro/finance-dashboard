import { useWindowSize } from "../hooks/useWindowSize";
import SummaryCards  from "../components/Dashboard/SummaryCards";
import RecentActivity from "../components/Dashboard/RecentActivity";
import AreaTrend      from "../components/Charts/AreaTrend";
import PieBreakdown   from "../components/Charts/PieBreakdown";
import MonthlyBar     from "../components/Charts/MonthlyBar";
import { useApp }     from "../context/AppContext";
import { TREND_DATA } from "../data/mockData";
import { fmtShort }   from "../utils/formatters";

export default function Dashboard() {
  const { isMobile, isTablet } = useWindowSize();
  const { stats } = useApp();

  const cur  = TREND_DATA[TREND_DATA.length - 1];
  const prev = TREND_DATA[TREND_DATA.length - 2];
  const iGrowth = prev ? (((cur.income - prev.income) / prev.income) * 100).toFixed(1) : 0;

  return (
    <div className="fade-in">
      {/* ── Summary Cards ── */}
      <SummaryCards />

      {/* ── Charts Row ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr" : "1.65fr 1fr",
        gap: isMobile ? 12 : 18,
        marginBottom: isMobile ? 12 : 20,
      }}>
        <AreaTrend />
        <PieBreakdown />
      </div>

      {/* ── Bottom Row ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr" : "1fr 1.65fr",
        gap: isMobile ? 12 : 18,
      }}>
        {/* Monthly snapshot */}
        <div className="card" style={{ padding: isMobile ? "16px 14px" : "22px 20px" }}>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
            Monthly Snapshot
          </h3>
          <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 14 }}>April 2025 performance</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 9, marginBottom: 16 }}>
            {[
              { label: "Income",   val: fmtShort(cur.income),   color: "var(--green)", note: `+${iGrowth}%` },
              { label: "Expenses", val: fmtShort(cur.expenses),  color: "var(--red)",   note: "this month" },
              { label: "Saved",    val: fmtShort(cur.balance),   color: "var(--gold)",  note: "net" },
            ].map((m, i) => (
              <div key={i} style={{ background: "var(--surf2)", borderRadius: 12, padding: "11px 8px", textAlign: "center" }}>
                <div style={{ fontSize: 9, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>{m.label}</div>
                <div style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 13 : 15, fontWeight: 700, color: m.color, marginTop: 4 }}>{m.val}</div>
                <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>{m.note}</div>
              </div>
            ))}
          </div>

          <MonthlyBar mini />
        </div>

        <RecentActivity />
      </div>
    </div>
  );
}
