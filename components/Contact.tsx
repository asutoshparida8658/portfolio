"use client";
import { motion } from "framer-motion";
import { GitFork, Link, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
      <div style={{ marginBottom: "3.5rem" }}>
        <p style={{
          fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--accent)",
          fontFamily: "DM Mono, monospace", marginBottom: "0.5rem",
        }}>
          // 04 — CONTACT
        </p>
        <h2 style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, lineHeight: 1.1,
        }}>
          Let{"'"}s Connect<span style={{ color: "var(--accent)" }}>.</span>
        </h2>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}
        className="contact-grid"
      >
        {/* Left */}
        <div>
          <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            I{"'"}m actively looking for opportunities in{" "}
            <span style={{ color: "var(--text)" }}>Frontend Development</span>,{" "}
            <span style={{ color: "var(--text)" }}>Technical Support</span>,{" "}
            <span style={{ color: "var(--text)" }}>IT Administration</span>,{" "}
            <span style={{ color: "var(--text)" }}>Data Analysis</span>, and{" "}
            <span style={{ color: "var(--text)" }}>Cybersecurity</span>.
            Whether you have a job opening, a project idea, or just want to say hi — my inbox is open.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            {[
              { icon: Mail, label: "Email", value: "asutoshparida9052@gmail.com", href: "mailto:asutoshparida9052@gmail.com" },
              { icon: Link, label: "LinkedIn", value: "/in/asutosh-parida-b3b686250", href: "https://www.linkedin.com/in/asutosh-parida-b3b686250/" },
              { icon: GitFork, label: "GitHub", value: "asutoshparida8658", href: "https://github.com/asutoshparida8658" },
              { icon: MapPin, label: "Location", value: "Bhubaneswar, Odisha, India", href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{ display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <div style={{
                  width: "36px", height: "36px", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--accent)", flexShrink: 0,
                }}>
                  <Icon size={15} />
                </div>
                <div>
                  <div style={{
                    fontSize: "0.65rem", letterSpacing: "0.15em", color: "var(--muted)",
                    fontFamily: "DM Mono, monospace", marginBottom: "0.15rem",
                  }}>
                    {label.toUpperCase()}
                  </div>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      style={{ fontSize: "0.8rem", color: "var(--text)", textDecoration: "none", fontFamily: "DM Mono, monospace" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
                    >
                      {value}
                    </a>
                  ) : (
                    <span style={{ fontSize: "0.8rem", color: "var(--text)", fontFamily: "DM Mono, monospace" }}>
                      {value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right CTA box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            border: "1px solid var(--border)", padding: "2.5rem",
            background: "var(--surface)", position: "relative", overflow: "hidden",
          }}
        >
          <div style={{
            position: "absolute", top: 0, right: 0, width: "150px", height: "150px",
            background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.5rem", marginBottom: "1rem" }}>
            Available for hire
          </h3>
          <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Open to full-time, part-time, and remote opportunities in Frontend Development,
            Technical Support, IT Administration, Data Analysis, and Cybersecurity.
          </p>
          <motion.a
            href="mailto:asutoshparida9052@gmail.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              background: "var(--accent)", color: "var(--bg)",
              padding: "0.8rem 1.8rem", fontSize: "0.8rem", fontWeight: 700,
              letterSpacing: "0.1em", textDecoration: "none", fontFamily: "Syne, sans-serif",
            }}
          >
            <Send size={14} /> SEND A MESSAGE
          </motion.a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
