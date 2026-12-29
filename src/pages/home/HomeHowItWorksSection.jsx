import ui from './HomeSections.module.css';

const STEPS = [
  {
    title: "Let's talk",
    description: 'Tell us about your team, your tools and what you want to improve.',
  },
  {
    title: 'Get a clear plan',
    description: "You'll receive a written proposal with goals, format and fixed pricing.",
  },
  {
    title: 'Learn by doing',
    description: 'Your team practices with guided, hands-on exercises.',
  },
  {
    title: 'Keep going',
    description: 'We answer follow-up questions and share materials your team can keep.',
  },
];

function HomeHowItWorksSection() {
  return (
    <section id="how-it-works" className={`${ui.sectionBase} ${ui.onBlue} ${ui.howItWorksSection}`}>
      <div className={ui.howItWorksInner}>
        <h2 className={`${ui.sectionTitle} ${ui.howItWorksTitle}`}>How It Works</h2>
        <ol className={ui.stepsTimeline}>
          {STEPS.map((step, index) => (
            <li className={ui.timelineStep} key={step.title}>
              <span className={ui.timelineNumber}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HomeHowItWorksSection;
