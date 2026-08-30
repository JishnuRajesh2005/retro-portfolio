import React, { useState } from "react";
import { raisedBorder, sunkenBorder } from "../styles/borders";

export default function AboutApp() {
  const [tab, setTab] = useState("Home");
  const tabs = ["Home", "Experience", "Publications", "Contact"];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          borderBottom: "2px solid #404040",
          background: "#c0c0c0",
          flexShrink: 0,
        }}
      >
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              ...raisedBorder,
              background: tab === t ? "#dfdfdf" : "#c0c0c0",
              padding: "5px 10px",
              fontFamily: "inherit",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: 12,
              whiteSpace: "nowrap",
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div
        style={{
          flex: 1,
          padding: "12px 14px",
          overflow: "auto",
          background: "#0d0d0d",
          color: "#0f0",
          minHeight: 0,
          WebkitOverflowScrolling: "touch",
          fontSize: 13,
          lineHeight: 1.6,
        }}
      >
        {tab === "Home" && (
          <>
            <div style={{ color: "#fff", fontSize: 18, fontWeight: "bold", marginBottom: 4, wordBreak: "break-word" }}>
              (#ID_2005) Jishnu Rajesh
            </div>
            <div style={{ opacity: 0.6, marginBottom: 14 }}>Chennai, Tamil Nadu</div>
            <ul style={{ lineHeight: 1.8, paddingLeft: 18 }}>
              <li>BCA – Data Science (Hons.) student at SRM Institute of Science and Technology, CGPA 9.41.</li>
              <li>
                Works across <span style={{ color: "#fff", fontWeight: "bold" }}>ML/AI, reinforcement learning,
                and NLP pipelines</span> — from RL flight-path optimization to LLM-powered document tools.
              </li>
              <li>Gold Medalist, Dept. of Mathematics and Statistics · Academic Topper 2023–24, Dept. of Computer Applications.</li>
              <li>Convenor, Directorate of Student Affairs – Gaming Club.</li>
            </ul>
            <div style={{ marginTop: 18, ...sunkenBorder, background: "#000", padding: 10 }}>
              <div style={{ color: "#fff", fontWeight: "bold", marginBottom: 6 }}>Skills</div>
              <div style={{ fontSize: 11, lineHeight: 1.7 }}>
                <b>Languages:</b> Python, C++, Java, SQL<br />
                <b>ML/AI:</b> PyTorch, TensorFlow, Scikit-learn, Ray RLlib, OpenCV, LangChain, Ollama, Gemini API<br />
                <b>Data:</b> Pandas, NumPy, Matplotlib, OpenAP, PaddleOCR<br />
                <b>Tools:</b> Git/GitHub, VS Code, Google Colab, Excel
              </div>
            </div>
          </>
        )}
        {tab === "Experience" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ ...sunkenBorder, background: "#000", padding: 10 }}>
              <div style={{ color: "#fff", fontWeight: "bold", wordBreak: "break-word" }}>
                Project Intern — Ashok Leyland Pvt. Ltd.
              </div>
              <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 6 }}>Dec 2025 – Jan 2026</div>
              <div style={{ fontSize: 12, lineHeight: 1.6 }}>
                Analyzed MPAS manufacturing data (baselining, validation, trend analysis) and presented
                data science findings as actionable KPIs to business executives.
              </div>
            </div>
            <div style={{ ...sunkenBorder, background: "#000", padding: 10 }}>
              <div style={{ color: "#fff", fontWeight: "bold", wordBreak: "break-word" }}>
                AI/ML Intern — Xtract.io Pvt. Ltd.
              </div>
              <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 6 }}>May 2025 – June 2025</div>
              <div style={{ fontSize: 12, lineHeight: 1.6 }}>
                Helped build an automated product-matching system combining rule-based logic and
                retrieval-augmented generation (RAG) for unstructured product data.
              </div>
            </div>
          </div>
        )}
        {tab === "Publications" && (
          <div style={{ ...sunkenBorder, background: "#000", padding: 10 }}>
            <div style={{ color: "#fff", fontWeight: "bold", marginBottom: 4, wordBreak: "break-word" }}>
              Time Bound Digital Ticketing Enforcement for Smart Urban Transport Systems
            </div>
            <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 8, wordBreak: "break-word" }}>
              Vyomesh B, Jishnu R — Arimaa Nokku, ICIKS 2026, Vol. 1, Issue 1, July 2026
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.6 }}>
              A time-bound digital ticketing framework using BLE and GPS-based geo-fencing to detect
              boarding events and prevent delayed ticket purchases in urban transport systems.
            </div>
          </div>
        )}
        {tab === "Contact" && (
          <div style={{ fontSize: 13, lineHeight: 2, wordBreak: "break-all" }}>
            <div>📧 rjishnu2005@gmail.com</div>
            <div>📱 +91 9345807805</div>
            <div>
              🔗{" "}
              <a href="https://www.linkedin.com/in/jishnu-rajesh-3b796b302/" target="_blank" rel="noopener noreferrer" style={{ color: "#0f0" }}>
                LinkedIn
              </a>
            </div>
            <div>
              🔗{" "}
              <a href="https://github.com/JishnuRajesh2005" target="_blank" rel="noopener noreferrer" style={{ color: "#0f0" }}>
                GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
