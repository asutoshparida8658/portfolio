"use client";
import { ExternalLink, GitFork } from "lucide-react";

const projects = [
  {
    id: "01",
    name: "AI-Powered Networking Chatbot",
    desc: "Intelligent chatbot for network troubleshooting, security review, and incident response. Leverages AI to diagnose issues and provide actionable solutions in real-time.",
    tech: ["TypeScript", "Next.js", "AI/LLM", "Networking"],
    github: "https://github.com/asutoshparida8658/A.I-powered-networking-chatbot",
    live: null,
    featured: true,
    tag: "FEATURED",
  },
  {
    id: "02",
    name: "LearnX AI",
    desc: "An AI-powered learning platform that personalizes educational content and provides intelligent tutoring experiences. Built with JavaScript and modern web technologies.",
    tech: ["JavaScript", "React", "AI Integration"],
    github: "https://github.com/asutoshparida8658/LearnX-AI",
    live: null,
    featured: true,
    tag: "AI",
  },
  {
    id: "03",
    name: "Face Recognition Attendance System",
    desc: "MERN stack + Python-based attendance management platform using facial recognition. Automates attendance tracking with high accuracy detection.",
    tech: ["Python", "MERN Stack", "OpenCV", "Face Recognition"],
    github: "https://github.com/asutoshparida8658/Face-recognition-based-attendance-system-",
    live: null,
    featured: false,
    tag: "ML",
  },
  {
    id: "04",
    name: "IoT Dashboard",
    desc: "Real-time IoT monitoring dashboard for visualizing sensor data, device health, and system metrics. Clean interface for managing connected devices.",
    tech: ["React", "IoT", "Real-time", "Dashboard"],
    github: "https://github.com/asutoshparida8658/iot-dashboard",
    live: null,
    featured: false,
    tag: "IOT",
  },
  {
    id: "05",
    name: "AAA School Website",
    desc: "Modern, responsive school website built with TypeScript. Features academic information, announcements, and institutional pages with clean design.",
    tech: ["TypeScript", "Next.js", "Responsive Design"],
    github: "https://github.com/asutoshparida8658/AAA-School-Website-",
    live: null,
    featured: false,
    tag: "WEB",
  },
  {
    id: "06",
    name: "NetTro Chatbot",
    desc: "Specialized AI chatbot focused on network troubleshooting, providing guided support for common networking issues, security reviews, and incident response protocols.",
    tech: ["AI", "Chatbot", "Networking", "Security"],
    github: "https://github.com/asutoshparida8658/NetTro-Chatbot",
    live: null,
    featured: false,
    tag: "AI",
  },
];

const tagColors: Record<string, string> = {
  FEATURED: "#00d4ff",
  AI: "#7c3aed",
  ML: "#10b981",
  IOT: "#f59e0b",
  WEB: "#ec4899",
};

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            color: "var(--accent)",
            fontFamily: "DM Mono, monospace",
            marginBottom: "0.5rem",
          }}
        >
          // 03 — PROJECTS
        </p>
        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 800,
            lineHeight: 1.1,
          }}
        >
          What I{"'"}ve Built
          <span style={{ color: "var(--accent)" }}>.</span>
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "1.8rem",
              position: "relative",
              transition: "all 0.25s",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)";
              e.currentTarget.style.background = "var(--surface2)";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.background = "var(--surface)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {/* Top row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "1.2rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.65rem",
                  fontFamily: "DM Mono, monospace",
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                }}
              >
                {project.id}
              </span>
              <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                <span
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    padding: "0.2rem 0.5rem",
                    border: `1px solid ${tagColors[project.tag] || "var(--border)"}`,
                    color: tagColors[project.tag] || "var(--muted)",
                    fontFamily: "DM Mono, monospace",
                    background: `${tagColors[project.tag]}15` || "transparent",
                  }}
                >
                  {project.tag}
                </span>
              </div>
            </div>

            <h3
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
                marginBottom: "0.8rem",
                lineHeight: 1.3,
              }}
            >
              {project.name}
            </h3>

            <p
              style={{
                fontSize: "0.78rem",
                color: "var(--muted)",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
              }}
            >
              {project.desc}
            </p>

            {/* Tech tags */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.4rem",
                marginBottom: "1.5rem",
              }}
            >
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "0.65rem",
                    fontFamily: "DM Mono, monospace",
                    padding: "0.2rem 0.5rem",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid var(--border)",
                    color: "var(--muted)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div style={{ display: "flex", gap: "1rem" }}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "var(--muted)",
                  textDecoration: "none",
                  fontSize: "0.72rem",
                  fontFamily: "DM Mono, monospace",
                  letterSpacing: "0.05em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                <GitFork size={14} /> Code
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    color: "var(--muted)",
                    textDecoration: "none",
                    fontSize: "0.72rem",
                    fontFamily: "DM Mono, monospace",
                    letterSpacing: "0.05em",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                >
                  <ExternalLink size={14} /> Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <a
          href="https://github.com/asutoshparida8658"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--muted)",
            textDecoration: "none",
            fontSize: "0.78rem",
            fontFamily: "DM Mono, monospace",
            letterSpacing: "0.1em",
            borderBottom: "1px solid var(--border)",
            paddingBottom: "2px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          <GitFork size={14} /> View all on GitHub
        </a>
      </div>
    </section>
  );
}
