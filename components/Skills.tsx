"use client";
import { motion } from "framer-motion";

const skillGroups = [
  {
    label: "Languages",
    icon: "{ }",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "C"],
  },
  {
    label: "Frontend Dev",
    icon: "◈",
    skills: ["React", "Next.js", "HTML5", "CSS3", "Flutter", "Android"],
  },
  {
    label: "Backend & DB",
    icon: "⬡",
    skills: ["Node.js", "MongoDB", "Firebase", "XAMPP", "REST APIs"],
  },
  {
    label: "Tools & Cloud",
    icon: "⚙",
    skills: ["VS Code", "Git", "GitHub", "Postman", "Vercel", "AWS", "Docker"],
  },
  {
    label: "AI & ML",
    icon: "◎",
    skills: ["LLM Integration", "Edge AI", "OpenAI API", "Python AI libs"],
  },
  {
    label: "Cybersecurity",
    icon: "⬔",
    skills: ["Security Fundamentals", "Access Control", "Incident Response", "VPN", "Network Security"],
  },
  {
    label: "Technical Support",
    icon: "⊕",
    skills: ["L1/L2 Support", "Root Cause Analysis", "SLA Management", "Troubleshooting"],
  },
  {
    label: "IT Administration",
    icon: "▣",
    skills: ["System Admin", "Cloud Infrastructure", "Kubernetes", "Docker", "GCP"],
  },
  {
    label: "Data Analysis",
    icon: "◐",
    skills: ["Data Visualization", "Python", "Excel", "Reporting", "Dashboards"],
  },
];

const techLogos = [
  { name: "React", color: "#61DAFB", symbol: "⚛" },
  { name: "Next.js", color: "#ffffff", symbol: "N" },
  { name: "Python", color: "#3776AB", symbol: "🐍" },
  { name: "TypeScript", color: "#3178C6", symbol: "TS" },
  { name: "Node.js", color: "#339933", symbol: "⬡" },
  { name: "AWS", color: "#FF9900", symbol: "☁" },
  { name: "Docker", color: "#2496ED", symbol: "🐳" },
  { name: "MongoDB", color: "#47A248", symbol: "🍃" },
  { name: "Git", color: "#F05032", symbol: "⎇" },
  { name: "Firebase", color: "#FFCA28", symbol: "🔥" },
  { name: "Kubernetes", color: "#326CE5", symbol: "☸" },
  { name: "GCP", color: "#4285F4", symbol: "G" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <p style={{
          fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--accent)",
          fontFamily: "DM Mono, monospace", marginBottom: "0.5rem",
        }}>
          // 02 — SKILLS
        </p>
        <h2 style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, lineHeight: 1.1,
        }}>
          Tech Stack<span style={{ color: "var(--accent)" }}>.</span>
        </h2>
      </div>

      {/* Floating tech logos */}
      <div style={{
        position: "relative", height: "120px", marginBottom: "3rem",
        overflow: "hidden", borderRadius: "4px",
        background: "linear-gradient(90deg, var(--bg) 0%, transparent 10%, transparent 90%, var(--bg) 100%)",
      }}>
        <motion.div
          style={{ display: "flex", gap: "1.5rem", position: "absolute", whiteSpace: "nowrap" }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...techLogos, ...techLogos].map((tech, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.2, y: -8 }}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                gap: "0.4rem", cursor: "default", minWidth: "70px",
              }}
            >
              <div style={{
                width: "52px", height: "52px",
                border: `1px solid ${tech.color}33`,
                background: `${tech.color}11`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.4rem", borderRadius: "8px",
                boxShadow: `0 0 12px ${tech.color}22`,
                transition: "all 0.3s",
              }}>
                {tech.symbol}
              </div>
              <span style={{
                fontSize: "0.6rem", color: "var(--muted)",
                fontFamily: "DM Mono, monospace", letterSpacing: "0.05em",
              }}>
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Skill grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1px", background: "var(--border)", border: "1px solid var(--border)",
      }}>
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.07 }}
            style={{
              background: "var(--surface)", padding: "1.8rem", transition: "background 0.2s",
            }}
            whileHover={{ backgroundColor: "var(--surface2)" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.2rem" }}>
              <span style={{ fontSize: "1.2rem", color: "var(--accent)", fontFamily: "monospace", lineHeight: 1 }}>
                {group.icon}
              </span>
              <span style={{
                fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.85rem",
                letterSpacing: "0.1em", color: "var(--text)", textTransform: "uppercase",
              }}>
                {group.label}
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {group.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.05, borderColor: "var(--accent)" }}
                  style={{
                    fontSize: "0.7rem", fontFamily: "DM Mono, monospace",
                    padding: "0.25rem 0.6rem",
                    background: "rgba(0,212,255,0.06)",
                    border: "1px solid rgba(0,212,255,0.12)",
                    color: "var(--muted)", letterSpacing: "0.05em", cursor: "default",
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
