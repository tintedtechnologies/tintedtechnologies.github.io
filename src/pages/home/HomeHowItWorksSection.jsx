import ui from './HomeSections.module.css';

const STEPS = [
  {
    title: 'Scoping Call',
    description: 'Clarify goals, audience, current capability, and business context.',
  },
  {
    title: 'Scoped Proposal',
    description: 'Define objectives, delivery format (virtual or on-site), duration, learning materials and outcomes.',
  },
  {
    title: 'Structured Delivery',
    description: 'Hands-on instruction, learning materials and practical exercises.',
  },
  {
    title: 'Post-Training Support',
    description: 'A dedicated Q&A window, resource access and optional follow-up sessions to reinforce learning and clarify implementation questions.',
  },
];

function HomeHowItWorksSection() {
  return (
    <section id="how-it-works" className={`${ui.sectionBase} ${ui.onBlue}`}>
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
