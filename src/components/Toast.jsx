import React, { useEffect } from "react";

export default function Toast({ message, type = "info" }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Component is removed by parent after timeout
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`toast toast--${type}`}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        minWidth: "300px",
        padding: "12px 16px",
        borderRadius: "6px",
        background: "var(--color-surface)",
        border: `1px solid var(--color-card-border)`,
        borderLeft: `4px solid ${
          type === "success"
            ? "var(--color-success)"
            : type === "error"
            ? "var(--color-error)"
            : type === "warning"
            ? "var(--color-warning)"
            : "var(--color-info)"
        }`,
        boxShadow: "var(--shadow-md)",
        animation: "slideIn 0.3s ease-out",
        zIndex: 1100,
      }}
    >
      {message}
    </div>
  );
}
