import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TREND_DATA } from "../../data/mockData";
import { ChartTooltip } from "../ui/ChartTooltip";
import { fmtShort } from "../../utils/formatters";
import { useWindowSize } from "../../hooks/useWindowSize";

export default function MonthlyBar({ mini = false }) {
  const { isMobile } = useWindowSize();
  const data = mini ? TREND_DATA.slice(-4) : TREND_DATA;

  return (
    <div className="card" style={{ padding: isMobile ? "16px 14px" : "22px 20px" }}>
      {!mini && (
        <>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
            Monthly Comparison
          </h3>
          <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 18 }}>
            Income vs Expenses by month
          </p>
        </>
      )}

      <ResponsiveContainer width="100%" height={mini ? 130 : (isMobile ? 180 : 225)}>
        <BarChart data={data} barGap={4} barCategoryGap="24%">
          <CartesianGrid stroke="var(--grid-line)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: isMobile ? 10 : 11 }} axisLine={false} tickLine={false} />
          <YAxis hide={mini} tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmtShort} width={46} />
          <Tooltip content={<ChartTooltip />} />
          {!mini && <Legend wrapperStyle={{ fontSize: 11, color: "var(--muted2)", paddingTop: 10 }} />}
          <Bar dataKey="income"   name="Income"   fill="#10b981" radius={[5, 5, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[5, 5, 0, 0]} />
          {!mini && <Bar dataKey="balance" name="Balance" fill="#f59e0b" radius={[5, 5, 0, 0]} />}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
