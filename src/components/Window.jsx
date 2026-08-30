import React, { useRef, useCallback, useEffect } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";
import { APPS } from "../config/appRegistry";

export default function Window({ win, isActive, onClose, onMinimize, onFocus, onMove }) {
  const dragRef = useRef(null);

  const startDrag = useCallback(
    (clientX, clientY) => {
      const offsetX = clientX - win.x;
      const offsetY = clientY - win.y;
      dragRef.current = { offsetX, offsetY };
      onFocus(win.id);
    },
    [win.x, win.y, win.id, onFocus]
  );

  const onMouseDown = (e) => {
    startDrag(e.clientX, e.clientY);
  };
  const onTouchStart = (e) => {
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  };

  useEffect(() => {
    const handleMove = (clientX, clientY) => {
      if (!dragRef.current) return;
      const { offsetX, offsetY } = dragRef.current;
      const newX = Math.max(
        0,
        Math.min(clientX - offsetX, window.innerWidth - 80)
      );
      const newY = Math.max(
        0,
        Math.min(clientY - offsetY, window.innerHeight - 44 - 30)
      );
      onMove(win.id, newX, newY);
    };
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      const t = e.touches[0];
      handleMove(t.clientX, t.clientY);
    };
    const stop = () => (dragRef.current = null);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", stop);
    };
  }, [win.id, onMove]);

  if (win.minimized) return null;
  const app = APPS[win.appId];

  return (
    <div
      onMouseDown={() => onFocus(win.id)}
      style={{
        position: "absolute",
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.z,
        ...raisedBorder,
        background: "#c0c0c0",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 4px 10px rgba(0,0,0,0.4)",
      }}
    >
      {/* title bar */}
      <div
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        style={{
          background: isActive
            ? "linear-gradient(90deg, #000080, #1084d0)"
            : "linear-gradient(90deg, #808080, #a0a0a0)",
          color: "#fff",
          padding: "4px 6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "grab",
          fontWeight: "bold",
          fontSize: 13,
          userSelect: "none",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span>{app.icon}</span>
          {app.title}
        </span>
        <span style={{ display: "flex", gap: 4 }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
            style={{ ...raisedBorder, width: 20, height: 20, fontSize: 12, cursor: "pointer", background: "#c0c0c0" }}
          >
            _
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
            style={{ ...raisedBorder, width: 20, height: 20, fontSize: 12, cursor: "pointer", background: "#c0c0c0" }}
          >
            ✕
          </button>
        </span>
      </div>
      {/* content */}
      <div style={{ flex: 1, ...sunkenBorder, margin: 2, overflow: "hidden" }}>{app.render()}</div>
    </div>
  );
}
