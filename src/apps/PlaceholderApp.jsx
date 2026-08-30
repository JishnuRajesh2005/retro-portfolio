import React from "react";

export default function PlaceholderApp({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", background: "#000", color: "#0f0", fontFamily: "monospace" }}>
      {label} — plug in your component here.
    </div>
  );
}
