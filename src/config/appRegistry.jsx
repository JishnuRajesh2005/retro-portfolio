import React from "react";
import AboutApp from "../apps/AboutApp";
import WritingApp from "../apps/WritingApp";
import ProjectsApp from "../apps/ProjectsApp";
import MinesweeperApp from "../apps/MinesweeperApp";
import PlaceholderApp from "../apps/PlaceholderApp";

// ---------- app registry ---------------------------------------------

export const APPS = {
  about: { title: "jishnu.exe", icon: "🧑", w: 400, h: 520, render: () => <AboutApp /> },
  blog: { title: "Writing", icon: "📝", w: 420, h: 480, render: () => <WritingApp /> },
  projects: { title: "Projects", icon: "📁", w: 420, h: 500, render: () => <ProjectsApp /> },
  minesweeper: { title: "Minesweeper", icon: "💣", w: 260, h: 380, render: () => <MinesweeperApp /> },
  gallery: { title: "Gallery", icon: "🌳", w: 400, h: 420, render: () => <PlaceholderApp label="Gallery" /> },
};

export const DESKTOP_ICONS = [
  { id: "blog", label: "Writing" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "jishnu.exe" },
  { id: "minesweeper", label: "Minesweeper" },
  { id: "gallery", label: "Gallery" },
];
