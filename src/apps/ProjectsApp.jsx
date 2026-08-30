import React, { useState } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";

const allTags = ["All", "python", "rl", "nlp", "llm"];

const projects = [
  {
    name: "AeroRL",
    desc: "PPO agent trained on stochastic ERA5 weather data with a multi-objective reward balancing fuel burn, time cost, and contrail emissions. Custom physics-based flight simulator; outperforms Dynamic Programming baselines on fuel and emissions.",
    tags: ["python", "rl"],
  },
  {
    name: "SQL Query Bot",
    desc: "LLM-powered system that reads database schema images, generates synthetic data, and converts natural-language prompts into executable SQL — OCR + LLM pipeline improved task efficiency by 30%.",
    tags: ["python", "nlp", "llm"],
  },
  {
    name: "Legal Document Summarizer AI",
    desc: "Streamlit app that extracts and summarizes legal PDFs/DOCX/TXT using locally hosted LLMs, with bilingual English–Tamil speech-to-text and text-to-speech for accessibility.",
    tags: ["python", "llm"],
  },
];

export default function ProjectsApp() {
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");
  const filtered = projects.filter(
    (p) =>
      (tag === "All" || p.tags.includes(tag)) &&
      p.name.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div style={{ height: "100%", overflow: "auto", background: "#c0c0c0", WebkitOverflowScrolling: "touch" }}>
      <div style={{ padding: "10px 10px 8px", borderBottom: "2px solid #808080" }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Find a project..."
          style={{
            ...sunkenBorder,
            width: "100%",
            padding: 6,
            fontFamily: "inherit",
            fontSize: 13,
            boxSizing: "border-box",
          }}
        />
        <div style={{ display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }}>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              style={{
                ...raisedBorder,
                background: tag === t ? "#000" : "#ddd",
                color: tag === t ? "#fff" : "#000",
                padding: "3px 8px",
                cursor: "pointer",
                fontSize: 11,
              }}
            >
              {t === "All" ? t : `#${t}`}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: 10, display: "grid", gap: 10 }}>
        {filtered.map((p) => (
          <div key={p.name} style={{ ...raisedBorder, background: "#fff", padding: 10 }}>
            <div style={{ fontWeight: "bold", fontSize: 13, wordBreak: "break-word" }}>{p.name}</div>
            <div style={{ fontSize: 12, margin: "4px 0", lineHeight: 1.5, wordBreak: "break-word" }}>{p.desc}</div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {p.tags.map((t) => (
                <span key={t} style={{ background: "#0a0", color: "#fff", fontSize: 10, padding: "2px 5px" }}>
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ opacity: 0.6 }}>No projects match.</div>}
      </div>
    </div>
  );
}
