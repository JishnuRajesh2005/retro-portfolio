import React, { useState, useRef, useEffect } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";
import { APPS, DESKTOP_ICONS } from "../config/appRegistry";
import Window from "../components/Window";
import DesktopIcon from "../components/DesktopIcon";
import StartMenu from "../components/StartMenu";


/*  RETRO DESKTOP PORTFOLIO — scaffold                                  */

export default function RetroDesktop() {
  const [windows, setWindows] = useState([]);
  const zCounter = useRef(10);
  const cascadeCounter = useRef(0);
  const [clock, setClock] = useState(new Date());
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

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
      const offset = (cascadeCounter.current % 5) * 24;
      cascadeCounter.current += 1;
      zCounter.current += 1;
      const id = `${appId}-${Date.now()}`;
      return [
        ...prev,
        {
          id,
          appId,
          x: 40 + offset,
          y: 40 + offset,
          w: app.w,
          h: app.h,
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

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        background: "linear-gradient(160deg, #4a6fa5 0%, #7a9cc6 45%, #cfd9e6 100%)",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {/* desktop icons */}
      <div style={{ position: "absolute", top: 16, left: 16, display: "flex", flexDirection: "column", gap: 20 }}>
        {DESKTOP_ICONS.map((d) => (
          <DesktopIcon key={d.id} label={d.label} icon={APPS[d.id].icon} onOpen={() => openWindow(d.id)} />
        ))}
      </div>

      {/* windows */}
      {windows.map((w) => (
        <Window
          key={w.id}
          win={w}
          isActive={w.id === activeId}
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
          height: 44,
          background: "#c0c0c0",
          ...raisedBorder,
          display: "flex",
          alignItems: "center",
          padding: "0 4px",
          gap: 4,
        }}
      >
        <button
          onClick={() => setStartMenuOpen((prev) => !prev)}
          style={{
            ...(startMenuOpen ? sunkenBorder : raisedBorder),
            background: startMenuOpen ? "#b0b0b0" : "#c0c0c0",
            fontWeight: "bold",
            padding: "6px 14px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          🪟 Start
        </button>
        {startMenuOpen && (
          <StartMenu
            onOpenApp={(appId) => openWindow(appId)}
            onClose={() => setStartMenuOpen(false)}
          />
        )}
        <div style={{ width: 2, alignSelf: "stretch", ...sunkenBorder }} />
        <div style={{ flex: 1, display: "flex", gap: 4, overflow: "auto" }}>
          {windows.map((w) => (
            <button
              key={w.id}
              onClick={() => (w.minimized ? focusWindow(w.id) : minimizeWindow(w.id))}
              style={{
                ...(w.id === activeId ? sunkenBorder : raisedBorder),
                background: "#c0c0c0",
                padding: "4px 10px",
                cursor: "pointer",
                fontSize: 12,
                whiteSpace: "nowrap",
                fontFamily: "inherit",
              }}
            >
              {APPS[w.appId].icon} {APPS[w.appId].title}
            </button>
          ))}
        </div>
        <div style={{ ...sunkenBorder, padding: "4px 10px", fontSize: 12, background: "#dfdfdf" }}>
          {clock.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
