import React from "react";

export default function DesktopIcon({ label, icon, isMobile, onOpen }) {
  return (
    <div
      onDoubleClick={onOpen}
      onTouchEnd={(e) => {
        e.preventDefault();
        onOpen();
      }}
      onClick={(e) => {
        // single-tap-to-open on actual touch input (not on hybrid devices)
        if (e.detail === 1 && e.nativeEvent?.pointerType === "touch") onOpen();
      }}
      style={{
        width: isMobile ? 64 : 84,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: isMobile ? 2 : 4,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <div style={{ fontSize: isMobile ? 28 : 34 }}>{icon}</div>
      <div
        style={{
          color: "#fff",
          fontSize: isMobile ? 10 : 12,
          textShadow: "1px 1px 1px #000",
          textAlign: "center",
          wordBreak: "break-word",
          lineHeight: 1.2,
        }}
      >
        {label}
      </div>
    </div>
  );
}
