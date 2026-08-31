import React, { useState, useRef, useEffect } from "react";
import { raisedBorder, sunkenBorder } from "./styles/borders";
import { APPS, DESKTOP_ICONS } from "./config/appRegistry";
import Window from "./components/Window";
import DesktopIcon from "./components/DesktopIcon";
import StartMenu from "./components/StartMenu";
import useViewport, { calcDvh } from "./hooks/useViewport";


/*  RETRO DESKTOP PORTFOLIO — scaffold                                  */

export default function RetroDesktop() {
  const [windows, setWindows] = useState([]);
  const zCounter = useRef(10);
  const cascadeCounter = useRef(0);
  const [clock, setClock] = useState(new Date());
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const { vw, vh, isMobile, isTablet } = useViewport();

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  /* ---- taskbar height varies by device ---- */
  const taskbarH = isMobile ? 38 : 44;

  const openWindow = (appId) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.appId === appId);
      if (existing) {
        zCounter.current += 1;
        return prev.map((w) =>
          w.id === existing.id ? { ...w, minimized: false, z: zCounter.current } : w
        );
      }
      const app = APPS[appId];
      const winW = isMobile ? vw - 8 : isTablet ? Math.min(app.w, vw - 24) : Math.min(app.w, vw - 40);
      const winH = isMobile ? vh - taskbarH - 8 : Math.min(app.h, vh - taskbarH - 16);
      const offset = isMobile ? 0 : (cascadeCounter.current % 5) * 24;
      const winX = isMobile ? 4 : Math.min(40 + offset, vw - winW - 8);
      const winY = isMobile ? 4 : Math.min(40 + offset, vh - winH - taskbarH - 4);
      cascadeCounter.current += 1;
      zCounter.current += 1;
      const id = `${appId}-${Date.now()}`;
      return [
        ...prev,
        {
          id,
          appId,
          x: winX,
          y: winY,
          w: winW,
          h: winH,
          z: zCounter.current,
          minimized: false,
        },
      ];
    });
  };

  const closeWindow = (id) => setWindows((prev) => prev.filter((w) => w.id !== id));
  const minimizeWindow = (id) =>
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  const focusWindow = (id) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)));
  };
  const moveWindow = (id, x, y) =>
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));

  const activeWindow = windows
    .filter((w) => !w.minimized)
    .sort((a, b) => b.z - a.z)[0];
  const activeId = activeWindow?.id ?? null;

  /* ---- desktop icon grid layout ---- */
  const iconLayout = isMobile
    ? { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "flex-start" }
    : { flexDirection: "column", flexWrap: "wrap", gap: 20 };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: CSS.supports?.("height", "100dvh") ? "100dvh" : "100vh",
        overflow: "hidden",
        background: "linear-gradient(160deg, #4a6fa5 0%, #7a9cc6 45%, #cfd9e6 100%)",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {/* desktop icons */}
      <div
        style={{
          position: "absolute",
          top: isMobile ? 10 : 16,
          left: isMobile ? 10 : 16,
          right: isMobile ? 10 : 16,
          display: "flex",
          ...iconLayout,
        }}
      >
        {DESKTOP_ICONS.map((d) => (
          <DesktopIcon
            key={d.id}
            label={d.label}
            icon={APPS[d.id].icon}
            isMobile={isMobile}
            onOpen={() => openWindow(d.id)}
          />
        ))}
      </div>

      {/* windows */}
      {windows.map((w) => (
        <Window
          key={w.id}
          win={w}
          isActive={w.id === activeId}
          isMobile={isMobile}
          taskbarH={taskbarH}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onFocus={focusWindow}
          onMove={moveWindow}
        />
      ))}

      {/* taskbar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: taskbarH,
          background: "#c0c0c0",
          ...raisedBorder,
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "0 2px" : "0 4px",
          gap: isMobile ? 2 : 4,
        }}
      >
        <button
          onClick={() => setStartMenuOpen((prev) => !prev)}
          style={{
            ...(startMenuOpen ? sunkenBorder : raisedBorder),
            background: startMenuOpen ? "#b0b0b0" : "#c0c0c0",
            fontWeight: "bold",
            padding: isMobile ? "4px 8px" : "6px 14px",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: isMobile ? 12 : 14,
            display: "flex",
            alignItems: "center",
            gap: 6,
            flexShrink: 0,
          }}
        >
          <img src="/icons/windows.ico" alt="Start" style={{ width: 16, height: 16, imageRendering: 'pixelated' }} draggable="false" />
          Start
        </button>
        {startMenuOpen && (
          <StartMenu
            isMobile={isMobile}
            taskbarH={taskbarH}
            onOpenApp={(appId) => openWindow(appId)}
            onClose={() => setStartMenuOpen(false)}
          />
        )}
        <div style={{ width: 2, alignSelf: "stretch", ...sunkenBorder }} />
        <div style={{ flex: 1, display: "flex", gap: isMobile ? 2 : 4, overflow: "auto", minWidth: 0 }}>
          {windows.map((w) => (
            <button
              key={w.id}
              onClick={() => (w.minimized ? focusWindow(w.id) : minimizeWindow(w.id))}
              style={{
                ...(w.id === activeId ? sunkenBorder : raisedBorder),
                background: "#c0c0c0",
                padding: isMobile ? "3px 5px" : "4px 10px",
                cursor: "pointer",
                fontSize: isMobile ? 11 : 12,
                whiteSpace: "nowrap",
                fontFamily: "inherit",
                maxWidth: isMobile ? 80 : isTablet ? 120 : "none",
                overflow: "hidden",
                textOverflow: "ellipsis",
                flexShrink: 1,
                minWidth: 0,
              }}
            >
              {APPS[w.appId].icon} {isMobile ? "" : APPS[w.appId].title}
            </button>
          ))}
        </div>
        <div
          style={{
            ...sunkenBorder,
            padding: isMobile ? "3px 6px" : "4px 10px",
            fontSize: isMobile ? 10 : 12,
            background: "#dfdfdf",
            flexShrink: 0,
            whiteSpace: "nowrap",
          }}
        >
          {isMobile
            ? clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            : clock.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
