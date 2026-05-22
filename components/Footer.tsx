export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)", padding: "2rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: "1rem", maxWidth: "1100px", margin: "0 auto",
    }}>
      <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1rem", color: "var(--accent)" }}>
        AP<span style={{ color: "var(--text)" }}>.</span>
      </span>
      <span style={{ fontSize: "0.72rem", color: "var(--muted)", fontFamily: "DM Mono, monospace", letterSpacing: "0.05em" }}>
        © 2025 Asutosh Parida
      </span>
    </footer>
  );
}
