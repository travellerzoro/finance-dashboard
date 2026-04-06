import { useApp } from "../../context/AppContext";
import Icon from "../ui/Icon";

const NAV_ITEMS = [
  { id: "dashboard",    icon: "dashboard",    label: "Home"    },
  { id: "transactions", icon: "transactions", label: "Txns"    },
  { id: "insights",     icon: "insights",     label: "Insights" },
];

export default function BottomNav() {
  const { tab, goTab } = useApp();

  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
      background: "var(--surf)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderTop: "1px solid var(--border)",
      display: "flex",
      height: "var(--bottom-nav-h)",
      paddingBottom: "env(safe-area-inset-bottom, 0px)",
    }}>
      {NAV_ITEMS.map((n) => {
        const active = tab === n.id;
        return (
          <button
            key={n.id}
            onClick={() => goTab(n.id)}
            style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: 4, background: "none", border: "none",
              cursor: "pointer", color: active ? "var(--gold)" : "var(--muted)",
              transition: "color .2s", position: "relative", fontFamily: "var(--font-body)",
            }}
          >
            {active && (
              <div style={{
                position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
                width: 36, height: 2, background: "var(--gold)",
                borderRadius: "0 0 3px 3px",
              }} />
            )}
            <Icon name={n.icon} size={21} color={active ? "var(--gold)" : "var(--muted)"} />
            <span style={{ fontSize: 10, fontWeight: active ? 700 : 400, letterSpacing: 0.5 }}>
              {n.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
