import { useWindowSize } from "../hooks/useWindowSize";
import KeyInsights       from "../components/Insights/KeyInsights";
import CategoryChart     from "../components/Insights/CategoryChart";
import MonthlyBar        from "../components/Charts/MonthlyBar";

export default function Insights() {
  const { isMobile, isTablet } = useWindowSize();

  return (
    <div className="slide-up">
      {/* Top row */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr" : "1fr 1.7fr",
        gap: isMobile ? 12 : 18,
        marginBottom: isMobile ? 12 : 18,
      }}>
        <KeyInsights />
        <CategoryChart />
      </div>

      {/* Full monthly trend */}
      <MonthlyBar />
    </div>
  );
}
