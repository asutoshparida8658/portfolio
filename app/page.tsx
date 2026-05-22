import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <Skills />
      </div>
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <Projects />
      </div>
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
