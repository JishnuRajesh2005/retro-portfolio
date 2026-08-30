import React from "react";

export default function DesktopIcon({ label, icon, onOpen }) {
  return (
    <div
      onDoubleClick={onOpen}
      onClick={(e) => {
        // single-tap-to-open on actual touch input (not on hybrid devices)
        if (e.detail === 1 && e.nativeEvent?.pointerType === "touch") onOpen();
      }}
      style={{
        width: 84,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <div style={{ fontSize: 34 }}>{icon}</div>
      <div
        style={{
          color: "#fff",
          fontSize: 12,
          textShadow: "1px 1px 1px #000",
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
}
