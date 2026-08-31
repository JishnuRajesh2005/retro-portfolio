import React, { useState, useMemo } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";
import useViewport from "../hooks/useViewport";

function makeBoard(rows, cols, mineCount, safeIdx) {
  const total = rows * cols;
  const mines = new Set();
  while (mines.size < mineCount) {
    const idx = Math.floor(Math.random() * total);
    if (idx !== safeIdx) mines.add(idx);
  }
  const cells = Array.from({ length: total }, (_, i) => ({
    mine: mines.has(i),
    revealed: false,
    flagged: false,
    adjacent: 0,
  }));
  const neighbors = (i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const out = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) out.push(nr * cols + nc);
      }
    }
    return out;
  };
  cells.forEach((cell, i) => {
    if (!cell.mine) cell.adjacent = neighbors(i).filter((n) => cells[n].mine).length;
  });
  return { cells, neighbors };
}

export default function MinesweeperApp() {
  const ROWS = 9;
  const COLS = 9;
  const MINES = 10;
  const [game, setGame] = useState(null); // { cells, neighbors }
  const [status, setStatus] = useState("playing"); // playing | won | lost
  const [flagCount, setFlagCount] = useState(0);
  const [flagMode, setFlagMode] = useState(false);
  const { vw, isMobile } = useViewport();

  /* Calculate cell size to fit available width.
     The window content area is the constraining factor.
     We leave room for padding (8px each side) + sunkenBorder (2px each) + some margin. */
  const cellSize = useMemo(() => {
    const available = Math.min(vw - 32, 400); // max 400 for large screens
    const size = Math.floor(available / COLS);
    return Math.max(18, Math.min(size, 30)); // clamp 18..30px
  }, [vw]);

  const reveal = (cells, neighbors, start) => {
    const stack = [start];
    while (stack.length) {
      const i = stack.pop();
      const cell = cells[i];
      if (cell.revealed || cell.flagged) continue;
      cell.revealed = true;
      if (cell.adjacent === 0 && !cell.mine) {
        neighbors(i).forEach((n) => {
          if (!cells[n].revealed) stack.push(n);
        });
      }
    }
  };

  const handleClick = (i) => {
    if (status !== "playing") return;
    let cells, neighbors;
    if (!game) {
      ({ cells, neighbors } = makeBoard(ROWS, COLS, MINES, i));
    } else {
      cells = game.cells.map((c) => ({ ...c }));
      neighbors = game.neighbors;
    }

    if (flagMode) {
      if (!cells[i].revealed) {
        cells[i].flagged = !cells[i].flagged;
        setFlagCount((f) => f + (cells[i].flagged ? 1 : -1));
        setGame({ cells, neighbors });
      }
      return;
    }

    if (cells[i].flagged) return;
    if (cells[i].mine) {
      cells.forEach((c) => {
        if (c.mine) c.revealed = true;
      });
      setGame({ cells, neighbors });
      setStatus("lost");
      return;
    }
    reveal(cells, neighbors, i);
    setGame({ cells, neighbors });
    const won = cells.every((c) => c.mine || c.revealed);
    if (won) setStatus("won");
  };

  const handleFlag = (e, i) => {
    e.preventDefault();
    if (!game || status !== "playing") return;
    const cells = game.cells.map((c) => ({ ...c }));
    if (!cells[i].revealed) {
      cells[i].flagged = !cells[i].flagged;
      setFlagCount((f) => f + (cells[i].flagged ? 1 : -1));
    }
    setGame({ cells, neighbors: game.neighbors });
  };

  const reset = () => {
    setGame(null);
    setStatus("playing");
    setFlagCount(0);
  };

  const numberColors = ["", "#0000fe", "#017e02", "#fe0000", "#010080", "#7e0002", "#008081", "#000", "#808080"];
  const cellFontSize = Math.max(10, cellSize - 12);

  return (
    <div style={{ height: "100%", background: "#c0c0c0", display: "flex", flexDirection: "column", padding: 8 }}>
      <div
        style={{
          ...sunkenBorder,
          background: "#c0c0c0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "4px 8px",
          marginBottom: 8,
          flexShrink: 0,
        }}
      >
        <div style={{ ...sunkenBorder, background: "#000", color: "#f00", padding: "2px 6px", fontFamily: "monospace", fontWeight: "bold" }}>
          {String(Math.max(0, MINES - flagCount)).padStart(3, "0")}
        </div>
        <button
          onClick={reset}
          style={{ ...raisedBorder, background: "#c0c0c0", width: 32, height: 32, fontSize: 16, cursor: "pointer" }}
        >
          {status === "lost" ? "😵" : status === "won" ? "😎" : "🙂"}
        </button>
        {isMobile ? (
          <button
            onClick={() => setFlagMode((prev) => !prev)}
            style={{
              ...(flagMode ? sunkenBorder : raisedBorder),
              background: flagMode ? "#a0a0a0" : "#c0c0c0",
              width: 32,
              height: 32,
              fontSize: 16,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            🚩
          </button>
        ) : (
          <div style={{ width: 40 }} />
        )}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, ${cellSize}px)`,
          gap: 0,
          ...sunkenBorder,
          background: "#808080",
          alignSelf: "center",
          flexShrink: 0,
        }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, i) => {
          const cell = game?.cells[i];
          const revealed = cell?.revealed;
          return (
            <div
              key={i}
              onClick={() => handleClick(i)}
              onContextMenu={(e) => handleFlag(e, i)}
              style={{
                width: cellSize,
                height: cellSize,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: cellFontSize,
                fontWeight: "bold",
                fontFamily: "monospace",
                cursor: "pointer",
                userSelect: "none",
                background: revealed ? "#c0c0c0" : "#c0c0c0",
                ...(revealed ? sunkenBorder : raisedBorder),
                color: cell?.mine ? "#000" : numberColors[cell?.adjacent || 0],
              }}
            >
              {revealed ? (cell.mine ? "💣" : cell.adjacent || "") : cell?.flagged ? "🚩" : ""}
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", marginTop: 8, fontSize: 11, opacity: 0.7, flexShrink: 0 }}>
        {isMobile ? "Tap to reveal · Use 🚩 button to flag" : "Left-click to reveal · Right-click to flag"}
        {status === "lost" && <div style={{ color: "red", fontWeight: "bold" }}>You hit a mine!</div>}
        {status === "won" && <div style={{ color: "green", fontWeight: "bold" }}>You win!</div>}
      </div>
    </div>
  );
}
