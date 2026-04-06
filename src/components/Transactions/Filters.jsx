import { useApp } from "../../context/AppContext";
import { useWindowSize } from "../../hooks/useWindowSize";
import Icon from "../ui/Icon";

export default function Filters() {
  const {
    fType, setFType, fCat, setFCat,
    search, setSearch, allCats,
    isAdmin, openAdd, resetFilters, doExport,
    filtered,
  } = useApp();
  const { isMobile } = useWindowSize();

  const sel = {
    background: "var(--surf2)",
    border: "1px solid var(--border)",
    borderRadius: 9,
    padding: "7px 10px",
    color: "var(--text)",
    fontFamily: "var(--font-body)",
    fontSize: 12,
    outline: "none",
    cursor: "pointer",
    appearance: "auto",
    transition: "border-color .2s",
  };

  const hasFilter = fType !== "all" || fCat !== "all" || search !== "";

  return (
    <div style={{
      padding: isMobile ? "12px 14px" : "14px 20px",
      borderBottom: "1px solid var(--border)",
      display: "flex", flexWrap: "wrap",
      gap: 8, alignItems: "center",
      justifyContent: "space-between",
    }}>
      {/* Count */}
      <div style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 13 : 14, fontWeight: 700, color: "var(--text)", flexShrink: 0 }}>
        {filtered.length}{" "}
        <span style={{ color: "var(--muted)", fontWeight: 400, fontSize: 12 }}>records</span>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        {/* Mobile search */}
        {isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: 7, background: "var(--surf2)", border: "1px solid var(--border)", borderRadius: 9, padding: "7px 11px", flex: "1 1 100%" }}>
            <Icon name="search" size={14} color="var(--muted)" />
            <input
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ background: "none", border: "none", outline: "none", color: "var(--text)", fontFamily: "var(--font-body)", fontSize: 13, flex: 1 }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", color: "var(--muted)" }}>
                <Icon name="close" size={12} />
              </button>
            )}
          </div>
        )}

        {/* Type filter */}
        <select value={fType} onChange={(e) => setFType(e.target.value)} style={sel}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select value={fCat} onChange={(e) => setFCat(e.target.value)} style={sel}>
          <option value="all">All Categories</option>
          {allCats.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Reset */}
        {hasFilter && (
          <button
            onClick={resetFilters}
            title="Reset filters"
            style={{ ...sel, display: "flex", alignItems: "center", gap: 5, color: "var(--muted2)" }}
          >
            <Icon name="reset" size={13} color="var(--muted)" />
            {!isMobile && "Reset"}
          </button>
        )}

        {/* Admin: Export */}
        {isAdmin && !isMobile && (
          <button
            onClick={doExport}
            style={{ ...sel, display: "flex", alignItems: "center", gap: 6, color: "var(--muted2)" }}
          >
            <Icon name="export" size={13} color="var(--muted)" />
            Export
          </button>
        )}

        {/* Admin: Add */}
        {isAdmin && (
          <button
            onClick={openAdd}
            style={{
              background: "linear-gradient(135deg, var(--gold), var(--gold2))",
              border: "none", borderRadius: 9, padding: "7px 14px",
              color: "#0a0f1e", fontFamily: "var(--font-head)",
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6,
              transition: "opacity .2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <Icon name="add" size={14} color="#0a0f1e" /> Add
          </button>
        )}
      </div>
    </div>
  );
}
