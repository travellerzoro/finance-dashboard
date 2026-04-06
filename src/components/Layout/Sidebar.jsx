import { useApp } from "../../context/AppContext";
import { useWindowSize } from "../../hooks/useWindowSize";
import Icon from "../ui/Icon";

const NAV_ITEMS = [
  { id: "dashboard",    icon: "dashboard",    label: "Dashboard"    },
  { id: "transactions", icon: "transactions", label: "Transactions" },
  { id: "insights",     icon: "insights",     label: "Insights"     },
];

export default function Sidebar() {
  const { tab, goTab, role, setRole, isAdmin, sidebar, setSidebar, doExport } = useApp();
  const { isDesktop } = useWindowSize();

  const sidebarStyle = {
    width: "var(--sidebar-w)",
    background: "var(--surf)",
    borderRight: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    position: isDesktop ? "sticky" : "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    height: "100vh",
    zIndex: 300,
    transition: "transform 0.3s cubic-bezier(.4,0,.2,1)",
    transform: isDesktop ? "none" : sidebar ? "translateX(0)" : "translateX(-110%)",
    boxShadow: isDesktop ? "none" : "6px 0 32px rgba(0,0,0,0.45)",
    flexShrink: 0,
  };

  return (
    <aside style={sidebarStyle}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{
            fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 800,
            background: "linear-gradient(135deg, var(--gold), var(--gold2))",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            letterSpacing: "-0.5px",
          }}>
            FinFlow
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)", letterSpacing: "2.5px", textTransform: "uppercase", marginTop: 2 }}>
            Finance Dashboard
          </div>
        </div>
        {!isDesktop && (
          <button onClick={() => setSidebar(false)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: 4, display: "flex" }}>
            <Icon name="close" size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ padding: "14px 10px", flex: 1, overflowY: "auto" }}>
        <div style={{ fontSize: 9, letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", padding: "8px 12px 6px" }}>
          Navigation
        </div>
        {NAV_ITEMS.map((n) => {
          const active = tab === n.id;
          return (
            <button
              key={n.id}
              onClick={() => goTab(n.id)}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 11,
                padding: "11px 12px", borderRadius: 11, cursor: "pointer",
                fontSize: 14, fontWeight: active ? 600 : 400, marginBottom: 3,
                border: "none", textAlign: "left", fontFamily: "var(--font-body)",
                color: active ? "var(--gold)" : "var(--muted2)",
                background: active
                  ? "linear-gradient(135deg, rgba(245,158,11,.13), rgba(251,191,36,.06))"
                  : "transparent",
                boxShadow: active ? "inset 0 0 0 1px rgba(245,158,11,.2)" : "none",
                transition: "all .18s",
              }}
              onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = "var(--surf2)"; e.currentTarget.style.color = "var(--text)"; } }}
              onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--muted2)"; } }}
            >
              <Icon name={n.icon} size={18} color={active ? "var(--gold)" : "var(--muted)"} />
              {n.label}
              {active && (
                <div style={{
                  marginLeft: "auto", width: 7, height: 7, borderRadius: "50%",
                  background: "var(--gold)", animation: "pulse-dot 2s infinite",
                }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "12px 10px 20px", borderTop: "1px solid var(--border)" }}>
        {isAdmin && (
          <button
            onClick={doExport}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "9px 12px", borderRadius: 10, marginBottom: 10,
              background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)",
              color: "var(--gold)", cursor: "pointer", fontSize: 13, fontWeight: 600,
              fontFamily: "var(--font-body)",
            }}
          >
            <Icon name="export" size={15} color="var(--gold)" />
            Export CSV
          </button>
        )}

        {/* Role switcher */}
        <button
          onClick={() => setRole((r) => (r === "admin" ? "viewer" : "admin"))}
          title="Click to switch role"
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: 10,
            padding: "11px 13px", background: "var(--surf2)", borderRadius: 12,
            border: "1px solid var(--border)", cursor: "pointer", fontFamily: "var(--font-body)",
            transition: "border-color .2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
        >
          <div style={{
            width: 9, height: 9, borderRadius: "50%", flexShrink: 0,
            background: role === "admin" ? "var(--gold)" : "var(--blue)",
            boxShadow: `0 0 10px ${role === "admin" ? "var(--gold)" : "var(--blue)"}`,
          }} />
          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={{ fontSize: 9, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>Active Role</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>
              {role === "admin" ? "Admin" : "Viewer"}
            </div>
          </div>
          <Icon name={role === "admin" ? "shield" : "eye"} size={14} color="var(--muted)" />
        </button>
      </div>
    </aside>
  );
}
