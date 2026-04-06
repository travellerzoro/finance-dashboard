import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { ChartTooltip } from "../ui/ChartTooltip";
import { CATEGORY_COLORS } from "../../data/mockData";
import { fmtShort } from "../../utils/formatters";
import { useWindowSize } from "../../hooks/useWindowSize";

export default function CategoryChart() {
  const { catData } = useApp();
  const { isMobile } = useWindowSize();

  const data = catData.map((d) => ({ ...d, fill: CATEGORY_COLORS[d.name] || "#64748b" }));

  return (
    <div className="card" style={{ padding: isMobile ? "16px 14px" : "22px 20px" }}>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
        Spending by Category
      </h3>
      <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 18 }}>Full expense category breakdown</p>

      {data.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "var(--muted)", fontSize: 13 }}>
          No expense data to display
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={isMobile ? 180 : 280}>
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 22 }}>
            <CartesianGrid stroke="var(--grid-line)" strokeDasharray="3 3" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "var(--muted)", fontSize: 10 }}
              axisLine={false} tickLine={false}
              tickFormatter={fmtShort}
            />
            <YAxis
              type="category" dataKey="name"
              tick={{ fill: "var(--muted2)", fontSize: isMobile ? 10 : 12 }}
              axisLine={false} tickLine={false}
              width={isMobile ? 62 : 84}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="value" name="Amount" radius={[0, 6, 6, 0]}>
              {data.map((e, i) => <Cell key={i} fill={e.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
