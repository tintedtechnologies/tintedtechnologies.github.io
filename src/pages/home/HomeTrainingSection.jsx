import ui from './HomeSections.module.css';

function HomeTrainingSection({ onOpenPricing }) {
  return (
    <section id="training" className={`${ui.sectionBase} ${ui.onWhite}`}>
      <div className={ui.trainingInner}>
        <div className={ui.centerHeading}>
          <h2 className={`${ui.sectionTitle} ${ui.trainingTitle}`}>
            Training <span className={ui.accent}>&</span> Skill Development
          </h2>
        </div>

        <div className={ui.mbLarge}>
          <p className={ui.groupLabel}>Training Services</p>
          <div className={ui.trainingGrid}>
            <div className={ui.serviceCard}>
              <div className={ui.iconTile}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                </svg>
              </div>
              <h3 className={ui.serviceCardTitle}>Half-Day Technical Workshop</h3>
              <p className={ui.serviceCardText}>
                Hands-on workshops that upskill teams in Azure PaaS services, automation, and AI. Focused on practical application, operational clarity, and measurable skill development.
              </p>
            </div>

            <div className={ui.serviceCard}>
              <div className={ui.iconTile}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" />
                </svg>
              </div>
              <h3 className={ui.serviceCardTitle}>Full-Day Technical Workshop</h3>
              <p className={ui.serviceCardText}>
                Structured training programs that build internal capability in Azure PaaS architecture, automation practices, and responsible AI integration. Designed to increase operational confidence, not create long-term dependency.
              </p>
            </div>
          </div>
        </div>

        <div className={ui.trainingCta}>
          <button
            type="button"
            onClick={onOpenPricing}
            className={`${ui.gradientButton} ${ui.primaryButton}`}
          >
            Training Packages & Pricing
          </button>
        </div>

      </div>
    </section>
  );
}

export default HomeTrainingSection;