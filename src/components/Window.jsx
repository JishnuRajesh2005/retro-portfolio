import React, { useRef, useCallback, useEffect } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";
import { calcDvh } from "../hooks/useViewport";
import { APPS } from "../config/appRegistry";

export default function Window({ win, isActive, isMobile, taskbarH, onClose, onMinimize, onFocus, onMove }) {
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
        Math.min(clientY - offsetY, window.innerHeight - taskbarH - 30)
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
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", stop);
    };
  }, [win.id, taskbarH, onMove]);

  if (win.minimized) return null;
  const app = APPS[win.appId];

  /* on mobile, windows are always full-width and stacked from top */
  const mobileOverrides = isMobile
    ? {
        left: 2,
        top: 2,
        width: "calc(100vw - 4px)",
        height: calcDvh(`100dvh - ${taskbarH + 4}px`),
      }
    : {};

  return (
    <div
      onMouseDown={() => onFocus(win.id)}
      style={{
        position: "absolute",
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        maxWidth: "calc(100vw - 4px)",
        maxHeight: calcDvh(`100dvh - ${taskbarH + 4}px`),
        zIndex: win.z,
        ...raisedBorder,
        background: "#c0c0c0",
        display: "flex",
        flexDirection: "column",
        boxShadow: isMobile ? "2px 2px 6px rgba(0,0,0,0.3)" : "4px 4px 10px rgba(0,0,0,0.4)",
        ...mobileOverrides,
      }}
    >
      {/* title bar */}
      <div
        onMouseDown={isMobile ? undefined : onMouseDown}
        onTouchStart={isMobile ? undefined : onTouchStart}
        style={{
          background: isActive
            ? "linear-gradient(90deg, #000080, #1084d0)"
            : "linear-gradient(90deg, #808080, #a0a0a0)",
          color: "#fff",
          padding: isMobile ? "3px 4px" : "4px 6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: isMobile ? "default" : "grab",
          fontWeight: "bold",
          fontSize: isMobile ? 12 : 13,
          userSelect: "none",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? 4 : 6,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            minWidth: 0,
          }}
        >
          <span style={{ flexShrink: 0 }}>{app.icon}</span>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{app.title}</span>
        </span>
        <span style={{ display: "flex", gap: isMobile ? 2 : 4, flexShrink: 0 }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
            style={{
              ...raisedBorder,
              width: isMobile ? 18 : 20,
              height: isMobile ? 18 : 20,
              fontSize: isMobile ? 10 : 12,
              cursor: "pointer",
              background: "#c0c0c0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
          >
            _
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
            style={{
              ...raisedBorder,
              width: isMobile ? 18 : 20,
              height: isMobile ? 18 : 20,
              fontSize: isMobile ? 10 : 12,
              cursor: "pointer",
              background: "#c0c0c0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
          >
            ✕
          </button>
        </span>
      </div>
      {/* content */}
      <div
        style={{
          flex: 1,
          ...sunkenBorder,
          margin: 2,
          overflow: "auto",
          minHeight: 0, /* crucial for flex child overflow to work */
          WebkitOverflowScrolling: "touch",
        }}
      >
        {app.render()}
      </div>
    </div>
  );
}
