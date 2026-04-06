import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { TREND_DATA } from "../../data/mockData";
import { ChartTooltip } from "../ui/ChartTooltip";
import { fmtShort } from "../../utils/formatters";
import { useWindowSize } from "../../hooks/useWindowSize";

export default function AreaTrend() {
  const { isMobile } = useWindowSize();

  return (
    <div className="card" style={{ padding: isMobile ? "16px 14px" : "22px 20px" }}>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 14 : 15, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
        Balance Trend
      </h3>
      <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 18 }}>
        7-month income vs expenses overview
      </p>

      <ResponsiveContainer width="100%" height={isMobile ? 165 : 228}>
        <AreaChart data={TREND_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.22} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="var(--grid-line)" strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmtShort} width={46} />
          <Tooltip content={<ChartTooltip />} />
          {!isMobile && <Legend wrapperStyle={{ fontSize: 11, color: "var(--muted2)", paddingTop: 10 }} />}

          <Area type="monotone" dataKey="income"   name="Income"   stroke="#10b981" strokeWidth={2}   fill="url(#gIncome)" />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2}   fill="url(#gExpense)" />
          <Area type="monotone" dataKey="balance"  name="Balance"  stroke="#f59e0b" strokeWidth={2.5} fill="url(#gBalance)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
