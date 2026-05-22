"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitFork, Link, Mail, ArrowDown } from "lucide-react";

const roles = [
  "Frontend Developer",
  "Technical Support Engineer",
  "IT Administrator",
  "Data Analyst",
  "Cybersecurity Enthusiast",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  return (
    <section
      id="about"
      className="grid-bg"
      style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", padding: "6rem 2rem 4rem",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Radial glows */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "10%",
        width: "300px", height: "300px",
        background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Animated coffee quote */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
        style={{
          position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)",
          whiteSpace: "nowrap", fontSize: "clamp(0.8rem, 2.5vw, 1.6rem)",
          fontFamily: "Syne, sans-serif", fontWeight: 800,
          color: "rgba(255,255,255,0.04)", letterSpacing: "0.08em",
          pointerEvents: "none", zIndex: 0, textAlign: "center",
          width: "100%", padding: "0 2rem",
        }}
      >
        <motion.span
          animate={{ opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          ☕ I believe, a perfect cup of coffee can be the ultimate solution for any stress.
        </motion.span>
      </motion.div>

      <div style={{ maxWidth: "860px", width: "100%", position: "relative", zIndex: 1 }}>
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            border: "1px solid rgba(0,212,255,0.2)", background: "rgba(0,212,255,0.05)",
            padding: "0.3rem 0.8rem", marginBottom: "2rem",
            fontSize: "0.7rem", letterSpacing: "0.15em",
            color: "var(--accent)", fontFamily: "DM Mono, monospace",
          }}
        >
          <span style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "#00ff87", display: "inline-block",
          }} className="pulse-glow" />
          OPEN TO OPPORTUNITIES
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(2.8rem, 8vw, 5.5rem)", fontWeight: 800,
            lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1rem",
          }}
        >
          Asutosh<br />
          <span style={{ color: "var(--accent)" }}>Parida</span>
          <span style={{ color: "var(--muted)" }}>.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)", color: "var(--muted)",
            marginBottom: "1.5rem", fontFamily: "DM Mono, monospace", minHeight: "2rem",
          }}
        >
          <span style={{ color: "var(--accent2)" }}>$</span>{" "}
          <span style={{ color: "var(--text)" }}>{displayed}</span>
          <span className="blink" style={{ color: "var(--accent)" }}>|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.8,
            maxWidth: "560px", marginBottom: "2.5rem",
          }}
        >
          B.Tech CSE graduate from Centurion University, Bhubaneswar.
          Building full-stack apps with AI integrations, exploring LLMs & Edge AI,
          and diving deep into cybersecurity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: "var(--accent)", color: "var(--bg)",
              padding: "0.7rem 1.8rem", fontSize: "0.8rem", fontWeight: 700,
              letterSpacing: "0.12em", textDecoration: "none",
              fontFamily: "Syne, sans-serif",
            }}
          >
            VIEW PROJECTS
          </motion.a>
          <motion.a
            href="mailto:asutoshparida9052@gmail.com"
            whileHover={{ scale: 1.04, borderColor: "var(--accent)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: "transparent", border: "1px solid var(--border)",
              color: "var(--text)", padding: "0.7rem 1.8rem",
              fontSize: "0.8rem", letterSpacing: "0.12em",
              textDecoration: "none", fontFamily: "Syne, sans-serif",
            }}
          >
            HIRE ME
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}
        >
          {[
            { icon: GitFork, href: "https://github.com/asutoshparida8658", label: "GitHub" },
            { icon: Link, href: "https://www.linkedin.com/in/asutosh-parida-b3b686250/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:asutoshparida9052@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              whileHover={{ scale: 1.2, color: "var(--accent)" }}
              style={{ color: "var(--muted)", display: "flex", textDecoration: "none" }}
            >
              <Icon size={20} />
            </motion.a>
          ))}
          <div style={{ width: "40px", height: "1px", background: "var(--border)" }} />
          <span style={{ fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.1em" }}>
            Bhubaneswar, Odisha
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem",
        color: "var(--muted)", fontSize: "0.65rem", letterSpacing: "0.15em",
      }}>
        <span>SCROLL</span>
        <ArrowDown size={14} className="floating" />
      </div>
    </section>
  );
}
