import React, { useState } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";
import { APPS } from "../config/appRegistry";

/* ------------------------------------------------------------------ */
/*  Windows 95-style Start Menu                                        */
/*  Renders a popup anchored above the taskbar Start button with a     */
/*  vertical branded sidebar and a list of all registered apps.        */
/* ------------------------------------------------------------------ */

const MENU_ITEMS = Object.entries(APPS).map(([id, app]) => ({
  id,
  label: app.title,
  icon: app.icon,
}));

export default function StartMenu({ onOpenApp, onClose }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [shutdownScreen, setShutdownScreen] = useState(false);

  /* ---- "It is now safe to turn off your computer" overlay --------- */
  if (shutdownScreen) {
    return (
      <div
        onClick={() => setShutdownScreen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99999,
          background: "#008080",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            color: "#ffaa00",
            fontSize: 28,
            fontFamily: "'Courier New', monospace",
            fontWeight: "bold",
            textAlign: "center",
            textShadow: "2px 2px 0 #000",
            lineHeight: 1.6,
          }}
        >
          It's now safe to turn off
          <br />
          your computer.
          <br />
          <br />
          haha you thought
          <div
            style={{
              fontSize: 13,
              color: "#aaa",
              marginTop: 24,
              fontWeight: "normal",
              textShadow: "none",
            }}
          >
            (click anywhere bro sorry)
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* click-away overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
        }}
      />

      {/* menu */}
      <div
        style={{
          position: "absolute",
          bottom: 44,
          left: 4,
          zIndex: 9999,
          ...raisedBorder,
          background: "#c0c0c0",
          display: "flex",
          width: 220,
          boxShadow: "4px -2px 10px rgba(0,0,0,0.35)",
        }}
      >
        {/* vertical branded sidebar */}
        <div
          style={{
            width: 32,
            background: "linear-gradient(to top, #000080, #1084d0)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            padding: "8px 0",
          }}
        >
          <span
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              color: "#fff",
              fontWeight: "bold",
              fontSize: 16,
              letterSpacing: 2,
              fontFamily: "'Courier New', monospace",
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            }}
          >
            Jishnu<span style={{ fontWeight: "normal", opacity: 0.7 }}>95</span>
          </span>
        </div>

        {/* menu items */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "4px 0" }}>
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onOpenApp(item.id);
                onClose();
              }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "7px 12px",
                border: "none",
                background: hoveredId === item.id ? "#000080" : "transparent",
                color: hoveredId === item.id ? "#fff" : "#000",
                cursor: "pointer",
                fontFamily: "'Courier New', monospace",
                fontSize: 13,
                textAlign: "left",
                width: "100%",
              }}
            >
              <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{item.icon}</span>
              {item.label}
            </button>
          ))}

          {/* divider */}
          <div
            style={{
              height: 2,
              margin: "4px 8px",
              borderTop: "1px solid #808080",
              borderBottom: "1px solid #fff",
            }}
          />

          {/* shut down */}
          <button
            onClick={() => setShutdownScreen(true)}
            onMouseEnter={() => setHoveredId("__shutdown")}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 12px",
              border: "none",
              background: hoveredId === "__shutdown" ? "#000080" : "transparent",
              color: hoveredId === "__shutdown" ? "#fff" : "#000",
              cursor: "pointer",
              fontFamily: "'Courier New', monospace",
              fontSize: 13,
              textAlign: "left",
              width: "100%",
            }}
          >
            <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>🔌</span>
            Shut Down...
          </button>
        </div>
      </div>
    </>
  );
}
