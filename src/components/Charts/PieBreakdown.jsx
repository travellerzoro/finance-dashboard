import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { PieTooltip } from "../ui/ChartTooltip";
import { CATEGORY_COLORS } from "../../data/mockData";
import { useWindowSize } from "../../hooks/useWindowSize";

export default function PieBreakdown() {
  const { catData } = useApp();
  const { isMobile } = useWindowSize();

  const data = catData.map((d) => ({ ...d, fill: CATEGORY_COLORS[d.name] || "#64748b" }));

  return (
    <div className="card" style={{ padding: isMobile ? "16px 14px" : "22px 20px" }}>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
        Spending Breakdown
      </h3>
      <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 10 }}>By category</p>

      {data.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "var(--muted)", fontSize: 13 }}>
          No expense data
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={isMobile ? 155 : 188}>
            <PieChart>
              <Pie
                data={data} cx="50%" cy="50%"
                innerRadius={isMobile ? 46 : 55}
                outerRadius={isMobile ? 72 : 84}
                paddingAngle={3} dataKey="value"
              >
                {data.map((e, i) => <Cell key={i} fill={e.fill} stroke="transparent" />)}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px 12px", marginTop: 8 }}>
            {data.map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--muted2)" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: c.fill, flexShrink: 0 }} />
                {c.name}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
