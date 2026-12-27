import ui from './HomeSections.module.css';

import BookingButton from '../../components/BookingButton';

function HomeHeroSection({ onRequestScopingCall, onViewWorkshops }) {
  return (
    <section id="hero" className={`${ui.heroSection} ${ui.onBlue}`}>
      <div className={ui.heroInner}>
        <div className={ui.heroCopy}>
          <h1 className={`${ui.heroTitle} ${ui.sectionTitle}`}>
            Hands-on Azure and AI training for teams.
          </h1>
          <p className={ui.heroSubtitle}>
            Practical workshops that help your team use Copilot, build AI agents and run apps on Azure with confidence.
          </p>
          <div className={ui.heroActions}>
            <BookingButton
              className={`${ui.gradientButton} ${ui.heroCta}`}
              onRequest={onRequestScopingCall}
            />
            <a href="#workshops" onClick={onViewWorkshops} className={ui.heroSecondaryCta}>
              See workshops
            </a>
          </div>
        </div>
        <aside className={ui.heroPanel}>
          <h2>What your team gets</h2>
          <ul>
            <li>Hands-on exercises</li>
            <li>Training planned around your tools</li>
            <li>Take-home materials</li>
            <li>Follow-up support</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default HomeHeroSection;
