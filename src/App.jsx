import { useApp }        from "./context/AppContext";
import { useWindowSize } from "./hooks/useWindowSize";
import Sidebar           from "./components/Layout/Sidebar";
import Topbar            from "./components/Layout/Topbar";
import BottomNav         from "./components/Layout/BottomNav";
import ToastContainer    from "./components/ui/Toast";
import Dashboard         from "./pages/Dashboard";
import Transactions      from "./pages/Transactions";
import Insights          from "./pages/Insights";

const PAGES = { dashboard: Dashboard, transactions: Transactions, insights: Insights };

export default function App() {
  const { tab, sidebar, setSidebar, dark } = useApp();
  const { isMobile, isDesktop } = useWindowSize();

  const Page = PAGES[tab] || Dashboard;

  return (
    <div className={dark ? "" : "light"} style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", transition: "background .3s, color .3s" }}>
      {/* Ambient layers */}
      <div className="ambient-top" />
      <div className="ambient-bottom" />
      <div className="dot-grid" />

      {/* Mobile sidebar overlay */}
      {sidebar && !isDesktop && (
        <div
          onClick={() => setSidebar(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 299 }}
        />
      )}

      {/* App layout */}
      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <Topbar />

          <main className="page-wrapper">
            <Page />
          </main>
        </div>
      </div>

      {/* Mobile bottom nav */}
      {isMobile && <BottomNav />}

      {/* Toasts */}
      <ToastContainer />
    </div>
  );
}
