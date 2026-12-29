import ui from './HomeSections.module.css';
import BookingButton from '../../components/BookingButton';
import LineIcon from '../../components/LineIcon';

const benefits = [
  { icon: 'practice', text: 'Hands-on exercises' },
  { icon: 'tools', text: 'Training planned around your tools' },
  { icon: 'materials', text: 'Take-home materials' },
  { icon: 'support', text: 'Follow-up support' },
];

const workshopSteps = [
  { icon: 'copilot', title: 'Learn', description: 'See the key ideas explained through live demos' },
  { icon: 'practice', title: 'Practice', description: 'Work through guided exercises together' },
  { icon: 'agent', title: 'Build', description: 'Apply it to a project based on your work' },
  { icon: 'materials', title: 'Plan', description: 'Leave with a 30/60/90-day action plan' },
];

function HomeHeroSection({ onRequestScopingCall, onViewWorkshops }) {
  return (
    <>
      <section id="hero" className={`${ui.heroSection} ${ui.onBlue}`}>
        <div className={ui.heroInner}>
          <div className={ui.heroCopy}>
            <p className={ui.heroKicker}>Azure and AI training for organizations</p>
            <h1 className={`${ui.heroTitle} ${ui.sectionTitle}`}>
              Help your team feel confident with Azure and AI
            </h1>
            <p className={ui.heroSubtitle}>
              We teach your people to use Copilot, build AI agents and run apps on Azure through hands-on workshops planned around the work they already do.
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
          <aside className={ui.heroPanel} aria-labelledby="hero-panel-title">
            <h2 id="hero-panel-title">A full-day workshop at a glance</h2>
            <ol className={ui.heroPanelSteps}>
              {workshopSteps.map((step) => (
                <li className={ui.heroPanelStep} key={step.title}>
                  <LineIcon name={step.icon} className={ui.heroPanelIcon} />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
      <section className={ui.heroBenefits} aria-label="What your team gets">
        <ul className={ui.heroBenefitsInner}>
          {benefits.map((benefit) => (
            <li className={ui.heroBenefit} key={benefit.text}>
              <LineIcon name={benefit.icon} className={ui.benefitIcon} />
              <span>{benefit.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default HomeHeroSection;
