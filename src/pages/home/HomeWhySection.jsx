import ui from './HomeSections.module.css';

function HomeWhySection({ onBookScopingCall, onOpenEngagement, onOpenPricing }) {
  return (
    <section id="why-us" className={`${ui.sectionBase} ${ui.whySection} ${ui.onBlue}`}>
      <div className={ui.whyInner}>
        <h2 className={`${ui.sectionTitle} ${ui.whyTitle}`}>
          Why <span className={ui.accent}>Tinted Technologies</span>
        </h2>
        <div className={ui.whyList}>
          {[
            'Real-world practitioner-led expertise',
            'Training and consulting from the same practitioner, no handoffs',
            'Cloud and AI skills aligned to real outcomes',
            'Practical work, not theory',
            'Clear scope, documentation, and delivery',
            'Deep Azure PaaS expertise from real enterprise deployment work'
          ].map((item, index) => (
            <div key={index} className={ui.whyItem}>
              <div className={ui.whyCheck}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="#ffffff" />
                </svg>
              </div>
              <p className={ui.whyText}>
                {item}
              </p>
            </div>
          ))}
        </div>
        <div className={ui.whyCtas}>
          <button
            onClick={onBookScopingCall}
            className={`${ui.gradientButton} ${ui.primaryButton}`}
          >
            Book a consulting call
          </button>
          <button
            onClick={onOpenEngagement}
            className={ui.secondaryButton}
          >
            How Engagement Works
          </button>
          <button
            onClick={onOpenPricing}
            className={ui.secondaryButton}
          >
            Training Packages & Pricing
          </button>
        </div>
      </div>
    </section>
  );
}

export default HomeWhySection;
