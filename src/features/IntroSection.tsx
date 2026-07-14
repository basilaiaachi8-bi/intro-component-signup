import React from "react";

export const IntroSection: React.FC = () => {
  return (
    <div style={{ color: "#fff", maxWidth: "500px" }}>
      <h1
        style={{
          fontSize: "3rem",
          lineHeight: "1.1",
          marginBottom: "1.5rem",
          fontWeight: 700,
        }}
      >
        Learn to code by watching others
      </h1>
      <p
        style={{
          fontSize: "1rem",
          opacity: 0.9,
          lineHeight: "1.6",
          fontWeight: 500,
        }}
      >
        See how experienced developers solve problems in real-time. Watching
        scripted tutorials is great, but understanding how developers think is
        invaluable.
      </p>
    </div>
  );
};
