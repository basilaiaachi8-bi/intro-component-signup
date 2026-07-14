import React from "react";

export const PromoBanner: React.FC = () => {
  return (
    <div
      style={{
        backgroundColor: "var(--accent-blue)",
        color: "#fff",
        textAlign: "center",
        padding: "1.2rem",
        borderRadius: "8px",
        boxShadow: "0px 8px 0px rgba(0, 0, 0, 0.15)",
        marginBottom: "1.5rem",
        fontSize: "0.95rem",
      }}
    >
      <strong style={{ fontWeight: 700 }}>Try it free 7 days</strong> then
      $20/mo. thereafter
    </div>
  );
};
