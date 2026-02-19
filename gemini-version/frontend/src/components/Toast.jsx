import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        background: type === "error" ? "var(--danger)" : "var(--success)",
        color: "#fff",
        padding: "0.8rem 1rem",
        borderRadius: "8px",
        boxShadow: "var(--shadow)",
      }}
    >
      {message}
    </div>
  );
}
