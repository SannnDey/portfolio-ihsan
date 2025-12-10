import styles from "../styles/index.module.css";
import aboutStyles from "../styles/AboutSection.module.css";
import ScrollReveal from "../components/ScrollReveal";
import Particles from "../components/Particles";

export default function AboutPage() {
  return (
    <div className={styles.page}>

      {/* 🔥 PARTICLES BACKGROUND */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,          // tetap di belakang konten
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

      {/* MAIN CONTENT */}
      <div className={styles.container}>
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>About Me</h1>
          <p className={styles.heroSubtitle}>
            Mengenal lebih jauh tentang saya, passion, dan pengalaman saya sebagai developer.
          </p>
        </section>

        <ScrollReveal animation="gentleSlideInLeft" duration={500}>
          <section className={aboutStyles.about}>
            <h2 className={aboutStyles.heading}>Background</h2>
            <div className={aboutStyles.content}>
              <p>Saya seorang <span className="text-white font-medium">Junior Web & Mobile Developer</span> yang
                berfokus membangun aplikasi modern dan fungsional. Saya terbiasa bekerja dengan
                <span className="text-white"> HTML, CSS, java, JavaScript, Dart, dan PHP</span>, serta mengembangkan REST API dan database.</p>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal animation="gentleSlideUp" duration={500} delay={100}>
          <section className={aboutStyles.about}>
            <h2 className={aboutStyles.heading}>Keahlian</h2>
            <div className={aboutStyles.content}>
              <p><strong>Front-End Development:</strong> HTML, CSS, JavaScript, TypeScript, Dart</p>
              <p><strong>Back-End Development:</strong> Node.js, Java, PHP</p>
              <p><strong>Framework Using:</strong> Next.js, React.js, Node.js, Flutter, Vaadin, Laravel, Quarkus</p>
              <p><strong>Database:</strong> MongoDB, PostgreSQL, MySQL </p>
              <p><strong>Tools & Platforms:</strong> Git, GitHub, VS Code, Intellij IDEA, Postman</p>
              <p><strong>Soft Skills:</strong> Problem Solving, Teamwork, Effective communication, Discipline and ability to work within specified deadlines</p>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal animation="gentleScaleIn" duration={500} delay={200}>
          <section className={aboutStyles.about}>
            <h2 className={aboutStyles.heading}>Philosophy</h2>
            <div className={aboutStyles.content}>
              <p>Saya percaya bahwa kode yang baik bukan hanya code yang berfungsi, tetapi code yang mudah dipahami, dirawat, dan dikembangkan. Setiap project saya dikerjakan dengan perhatian terhadap detail, performance optimization, dan user-centered design principles.</p>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
