import styles from "../styles/index.module.css";
import ContactSection from "../features/contact/ContactSection";
import ScrollReveal from "../components/ScrollReveal";
import Particles from "../components/Particles"; // <-- import Particles

export default function ContactPage() {
  return (
    <div className={styles.page}>

      {/* 🔥 FULLSCREEN PARTICLES BACKGROUND */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100vh",  // full viewport height
          zIndex: -1,
          pointerEvents: "none",
        }}
      >
        <Particles
          particleColors={["#c237bbff", "#1e27a3ff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={200}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* 🔥 SEMUA KONTEN DI DEPAN PARTICLE */}
      <div className={styles.container}>
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>Get In Touch</h1>
          <p className={styles.heroSubtitle}>
            Hubungi saya untuk diskusi tentang project, kolaborasi, atau sekadar berbincang tentang teknologi dan web development.
          </p>
        </section>


        <ScrollReveal animation="gentleSlideInLeft" duration={500} delay={100}>
          <section style={{ marginTop: "4rem", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(1, minmax(0, 1fr))", gap: "1rem" }}>
              {/* Email */}
              <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "8px", transition: "all 300ms ease", cursor: "pointer" }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.1)"}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--foreground)" }}>Email</h3>
                <p style={{ margin: 0, color: "var(--accent)", textDecoration: "none" }}>
                  <a href="mailto:ihsanul.wahid10@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>ihsanul.wahid10@gmail.com</a>
                </p>
              </div>

              {/* LinkedIn */}
              <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "8px", transition: "all 300ms ease", cursor: "pointer" }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.1)"}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--foreground)" }}>Whatsapp</h3>
                <p style={{ margin: 0, color: "var(--accent)", textDecoration: "none" }}>
                  <a href="https://wa.me/628814714761" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>Visit Whatsapp →</a>
                </p>
              </div>

              {/* GitHub */}
              <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "8px", transition: "all 300ms ease", cursor: "pointer" }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.1)"}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--foreground)" }}>GitHub</h3>
                <p style={{ margin: 0, color: "var(--accent)", textDecoration: "none" }}>
                  <a href="https://github.com/SannnDey" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>Follow Me →</a>
                </p>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
