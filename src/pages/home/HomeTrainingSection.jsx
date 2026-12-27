import ui from './HomeSections.module.css';
import BookingButton from '../../components/BookingButton';

function HomeTrainingSection({ onRequestScopingCall }) {
  const topics = [
    {
      title: 'Getting Started with Copilot',
      audience: 'Business teams new to AI',
      outcomes: [
        'Write clear, effective prompts',
        'Check AI answers before using them',
        'Protect sensitive company information',
      ],
    },
    {
      title: 'Build AI Agents with Microsoft Foundry',
      audience: 'Technical teams, beginner to experienced',
      outcomes: [
        'Plan an agent around a business need',
        'Connect it to tools and data',
        'Test it before release',
      ],
    },
    {
      title: 'Azure App Service and PaaS',
      audience: 'Developers and cloud teams',
      outcomes: [
        'Choose the right Azure service',
        'Deploy and secure applications',
        'Monitor performance and control costs',
      ],
    },
  ];

  return (
    <section id="workshops" className={`${ui.sectionBase} ${ui.onWhite}`}>
      <div className={ui.trainingInner}>
        <div className={ui.sectionHeading}>
          <h2 className={`${ui.sectionTitle} ${ui.trainingTitle}`}>
            Workshops
          </h2>
        </div>

        <div className={ui.trainingGrid}>
          {topics.map((topic) => (
            <article className={ui.serviceCard} key={topic.title}>
              <h3 className={ui.serviceCardTitle}>{topic.title}</h3>
              <p className={ui.workshopAudience}><strong>For:</strong> {topic.audience}</p>
              <h4 className={ui.workshopOutcomesTitle}>Your team will be able to</h4>
              <ul className={ui.workshopOutcomes}>
                {topic.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className={ui.pricingBlock}>
          <h2 className={`${ui.sectionTitle} ${ui.formatsTitle}`}>Workshop formats</h2>
          <table className={ui.formatTable}>
            <thead>
              <tr>
                <th scope="col">Format</th>
                <th scope="col">Duration</th>
                <th scope="col">Best for</th>
                <th scope="col">Includes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Half-Day Workshop</th>
                <td data-label="Duration">4 hours</td>
                <td data-label="Best for">Building a shared foundation in one topic.</td>
                <td data-label="Includes">Guided exercises, take-home materials and a follow-up Q&amp;A window.</td>
              </tr>
              <tr>
                <th scope="row">Full-Day Workshop</th>
                <td data-label="Duration">8 hours</td>
                <td data-label="Best for">Applying new skills to a real business need.</td>
                <td data-label="Includes">Everything in the half day, a team project and a 30/60/90-day action plan.</td>
              </tr>
            </tbody>
          </table>
          <p className={ui.pricingNote}>Available virtually or on-site. You&apos;ll receive a written proposal with fixed pricing before any work begins.</p>
          <div className={ui.trainingCta}>
            <BookingButton
              className={`${ui.gradientButton} ${ui.primaryButton}`}
              onRequest={onRequestScopingCall}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeTrainingSection;