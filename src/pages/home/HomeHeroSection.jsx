import ui from './HomeSections.module.css';

function HomeHeroSection({ onBookScopingCall, onViewTraining }) {
  return (
    <section id="hero" className={`${ui.heroSection} ${ui.onBlue}`}>
      <div className={ui.heroInner}>
        <p className={ui.heroBadge}>Consulting and Training for Modern Teams.</p>
        <h1 className={`${ui.heroTitle} ${ui.sectionTitle}`}>
          Tinted <span className={ui.accent}>Technologies</span>
        </h1>
        <p className={ui.heroSubtitle}>
          Develop High-Performing Teams. Build Future-Ready Systems.
        </p>
        <div className={ui.heroActions}>
          <a
            href="#contact"
            onClick={onBookScopingCall}
            className={`${ui.gradientButton} ${ui.heroCta}`}
          >
            Book a consulting call →
          </a>
          <a href="#training" onClick={onViewTraining} className={ui.heroSecondaryCta}>
            Or view training options
          </a>
        </div>
      </div>
    </section>
  );
}

export default HomeHeroSection;
