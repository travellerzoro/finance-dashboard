import { useApp } from "../../context/AppContext";
import Icon from "./Icon";

export default function ToastContainer() {
  const { toasts } = useApp();
  if (!toasts.length) return null;

  const icons = { success: "check", error: "close", info: "info" };
  const colors = { success: "var(--green)", error: "var(--red)", info: "var(--blue)" };

  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <Icon name={icons[t.type] || "info"} size={15} color={colors[t.type]} />
          <span style={{ fontSize: 13, color: "var(--text)" }}>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
