import { useApp } from "../context/AppContext";

export default function ToastContainer() {
  const { toasts, closeToast } = useApp();

  return (
    <div className="toast-overlay">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span className="toast-icon">{t.type === "success" ? "✅" : "❌"}</span>
          <span className="toast-msg">{t.message}</span>
          <button className="toast-close" onClick={() => closeToast(t.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}
