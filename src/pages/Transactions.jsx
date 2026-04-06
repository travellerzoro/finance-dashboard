import { useWindowSize }       from "../hooks/useWindowSize";
import { useApp }              from "../context/AppContext";
import Filters                 from "../components/Transactions/Filters";
import TransactionTable        from "../components/Transactions/TransactionTable";
import TransactionCards        from "../components/Transactions/TransactionCards";
import Pagination              from "../components/Transactions/Pagination";
import AddEditModal            from "../components/Transactions/AddEditModal";
import Icon                    from "../components/ui/Icon";

export default function Transactions() {
  const { filtered, paginated } = useApp();
  const { isMobile } = useWindowSize();

  const isEmpty = filtered.length === 0;

  return (
    <div className="slide-left">
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <Filters />

        {isEmpty ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--muted)" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 15, fontWeight: 500, color: "var(--text2)", marginBottom: 6 }}>
              No transactions found
            </div>
            <p style={{ fontSize: 13 }}>Try adjusting your search or filters</p>
          </div>
        ) : isMobile ? (
          <TransactionCards />
        ) : (
          <TransactionTable />
        )}

        {!isEmpty && <Pagination />}
      </div>

      <AddEditModal />
    </div>
  );
}
