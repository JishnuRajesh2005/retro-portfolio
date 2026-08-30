import React, { useState } from "react";
import { raisedBorder } from "../styles/borders";

const posts = [
  {
    title: "The Elevator",
    date: "2026",
    tag: "Poetry",
    content: `As the door closes in front of me,
just as I was getting ready to leave.
Reaching out for buttons at random,
hoping one of them leads to my destination.

It begins to rise slowly,
suddenly the ground feels like a castaway,
stranded like an island beneath me,
watching as I leave it behind.

Floor by floor I go,
though I never intended to press a button,
maybe I'm still on the ground waiting,
for someone to tell me where to go.

The bell dings at last,
whether I'm ready or not.
The doors open slowly but surely,
and I leave the doors behind.`,
  },
  {
    title: "I wonder",
    date: "2026",
    tag: "Poetry",
    content: `I still love you,
even though I probably shouldn't.

Sometimes I wonder,
Am I the sea that keeps waving?
returning over and over again,
even though I can never keep it.

Am I the lighthouse that never turns it's light off?
keeping the light on,
even though your ship doesn't sail.

Sometimes I wonder,
Were you the horizon?
never stopped walking towards you but,
you were already living beyond my sight.

Were you a comet?
The kind of grace that never fails but,
you made my whole world stop when you disappeared.

Maybe one day
 I'll finally know the difference.
But I only know that I still love you,
even though I probably shouldn't.`,
  },
];

export default function WritingApp() {
  const [open, setOpen] = useState(null);
  if (open !== null) {
    const p = posts[open];
    return (
      <div style={{ padding: 20, background: "#111", color: "#eee", height: "100%", overflow: "auto" }}>
        <button
          onClick={() => setOpen(null)}
          style={{ ...raisedBorder, background: "#c0c0c0", padding: "4px 10px", marginBottom: 16, cursor: "pointer" }}
        >
          ← Writing
        </button>
        <h1 style={{ fontFamily: "monospace" }}>{p.title}</h1>
        <div style={{ opacity: 0.6, marginBottom: 20 }}>{p.tag} · {p.date}</div>
        <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{p.content}</p>
      </div>
    );
  }
  return (
    <div style={{ padding: 16, background: "#eee", height: "100%", overflow: "auto" }}>
      {posts.map((p, i) => (
        <div
          key={i}
          onClick={() => setOpen(i)}
          style={{ ...raisedBorder, background: "#fff", padding: 12, marginBottom: 10, cursor: "pointer" }}
        >
          <div style={{ fontWeight: "bold" }}>{p.title}</div>
          <div style={{ fontSize: 12, opacity: 0.6 }}>{p.tag} · {p.date}</div>
        </div>
      ))}
    </div>
  );
}
