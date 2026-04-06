import { useApp } from "../../context/AppContext";
import { useWindowSize } from "../../hooks/useWindowSize";
import Icon from "../ui/Icon";

const PAGE_TITLES = {
  dashboard:    "Overview",
  transactions: "Transactions",
  insights:     "Insights",
};

export default function Topbar() {
  const { tab, dark, setDark, role, sidebar, setSidebar, search, setSearch } = useApp();
  const { isMobile, isDesktop } = useWindowSize();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 200,
      background: dark ? "rgba(6,11,24,0.92)" : "rgba(240,244,255,0.92)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid var(--border)",
      padding: `0 ${isMobile ? 14 : 26}px`,
      height: "var(--topbar-h)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexShrink: 0,
    }}>
      {/* Left */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {!isDesktop && (
          <button
            onClick={() => setSidebar((s) => !s)}
            style={{ width: 36, height: 36, borderRadius: 9, background: "var(--surf2)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <Icon name="menu" size={18} color="var(--muted2)" />
          </button>
        )}
        <div>
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: isMobile ? 16 : 19, fontWeight: 700, color: "var(--text)", lineHeight: 1 }}>
            {PAGE_TITLES[tab]}
          </h1>
          {!isMobile && (
            <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{today}</p>
          )}
        </div>
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* Desktop search (transactions only) */}
        {!isMobile && tab === "transactions" && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--surf2)", border: "1px solid var(--border)", borderRadius: 10, padding: "7px 13px" }}>
            <Icon name="search" size={15} color="var(--muted)" />
            <input
              placeholder="Search transactions…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ background: "none", border: "none", outline: "none", color: "var(--text)", fontFamily: "var(--font-body)", fontSize: 13, width: 160 }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", display: "flex" }}>
                <Icon name="close" size={13} />
              </button>
            )}
          </div>
        )}

        {/* Theme toggle */}
        <button
          onClick={() => setDark((d) => !d)}
          title="Toggle theme"
          style={{ width: 36, height: 36, borderRadius: 9, background: "var(--surf2)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <Icon name={dark ? "sun" : "moon"} size={17} color={dark ? "var(--gold)" : "var(--blue)"} />
        </button>

        {/* Role badge */}
        <div style={{
          height: 36, borderRadius: 9, padding: "0 11px",
          background: role === "admin" ? "rgba(245,158,11,0.1)" : "rgba(59,130,246,0.1)",
          border: `1px solid ${role === "admin" ? "rgba(245,158,11,.28)" : "rgba(59,130,246,.28)"}`,
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <div style={{
            width: 7, height: 7, borderRadius: "50%",
            background: role === "admin" ? "var(--gold)" : "var(--blue)",
            boxShadow: `0 0 8px ${role === "admin" ? "var(--gold)" : "var(--blue)"}`,
          }} />
          {!isMobile && (
            <span style={{
              fontSize: 12, fontWeight: 700, fontFamily: "var(--font-head)",
              color: role === "admin" ? "var(--gold)" : "var(--blue)",
            }}>
              {role === "admin" ? "Admin" : "Viewer"}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
