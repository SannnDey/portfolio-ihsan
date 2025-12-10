import Link from "next/link";
import ProjectsSection from "../features/projects/ProjectsSection";
import AboutSection from "../features/about/AboutSection";
import ScrollReveal from "../components/ScrollReveal";
import { useEffect } from "react";
import usePortfolioStore from "../stores/usePortfolioStore";
import styles from "../styles/index.module.css";

// Import Particles
import Particles from "../components/Particles";


export default function Home() {
  const load = usePortfolioStore((s) => s.loadSampleData);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className={styles.page}>

      {/* 🔥 FULLSCREEN PARTICLES BACKGROUND */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: '100%',
          height: '600px',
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

      {/* 🔥 SEMUA KONTEN DI DEPAN PARTIKEL */}
      <div className={styles.container}>

        {/* Hero Section */}

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            {/* Teks */}
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>Halo, saya Muhammad Ihsanul Wahid</h1>
              <p className={styles.heroSubtitle}>
                Saya seorang Web & Mobile Developer yang suka membangun aplikasi dengan desain
                modern, performa cepat, dan pengalaman pengguna yang mulus. Saya percaya aplikasi yang baik
                adalah aplikasi yang bermanfaat dan menyenangkan digunakan.
              </p>

              <div className={styles.heroButtons}>
                <Link href="/projects" className={styles.buttonPrimary}>View My Work</Link>
                <Link href="/about" className={styles.buttonSecondary}>Learn About Me</Link>
              </div>
            </div>

            {/* Foto */}
            <div className={styles.heroImage}>
              <img src="/images/profile/img3.jpg" alt="Profile" />
            </div>
          </div>
        </section>





        {/* Featured Projects */}
        <ScrollReveal animation="gentleSlideUp" duration={500}>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Featured Projects</h2>
              <Link
                href="/projects"
                className={styles.viewAllLink}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(6px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
              >
                View All →
              </Link>
            </div>
            <ProjectsSection limit={3} />
          </section>
        </ScrollReveal>

        {/* About Section */}
        <ScrollReveal animation="gentleSlideInLeft" duration={500}>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>About</h2>
              <Link
                href="/about"
                className={styles.viewAllLink}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(6px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
              >
                Read More →
              </Link>
            </div>
            <AboutSection />
          </section>
        </ScrollReveal>

      </div>
    </div>
  );
}
