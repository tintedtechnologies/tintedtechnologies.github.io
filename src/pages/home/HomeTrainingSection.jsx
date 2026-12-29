import ui from './HomeSections.module.css';
import BookingButton from '../../components/BookingButton';
import LineIcon from '../../components/LineIcon';

function HomeTrainingSection({ onRequestScopingCall }) {
  const topics = [
    {
      title: 'Getting Started with Copilot',
      icon: 'copilot',
      audience: 'Business teams new to AI',
      outcomes: [
        'Write clear, effective prompts',
        'Check AI answers before using them',
        'Protect sensitive company information',
      ],
    },
    {
      title: 'Build AI Agents with Microsoft Foundry',
      icon: 'agent',
      audience: 'Technical teams, beginner to experienced',
      outcomes: [
        'Plan an agent around a business need',
        'Connect it to tools and data',
        'Test it before release',
      ],
    },
    {
      title: 'Azure App Service and PaaS',
      icon: 'azure',
      audience: 'Developers and cloud teams',
      outcomes: [
        'Choose the right Azure service',
        'Deploy and secure applications',
        'Monitor performance and control costs',
      ],
    },
  ];
  const formats = [
    {
      duration: '4 hours',
      name: 'Half-Day Workshop',
      bestFor: 'Building a shared foundation in one topic',
      checklist: ['Guided exercises', 'Take-home materials', 'Follow-up Q&A window'],
    },
    {
      duration: '8 hours',
      name: 'Full-Day Workshop',
      bestFor: 'Applying new skills to a real business need',
      checklist: ['Everything in the half day', 'Team project', '30/60/90-day action plan'],
    },
  ];

  return (
    <section id="workshops" className={`${ui.sectionBase} ${ui.onCream}`}>
      <div className={ui.trainingInner}>
        <div className={ui.sectionHeading}>
          <h2 className={`${ui.sectionTitle} ${ui.trainingTitle}`}>
            Workshops
          </h2>
          <p className={ui.workshopIntro}>
            Whether your team is just starting or ready to build, we&apos;ll meet them where they are.
          </p>
        </div>

        <div className={ui.trainingGrid}>
          {topics.map((topic) => (
            <article className={ui.serviceCard} key={topic.title}>
              <LineIcon name={topic.icon} className={ui.workshopIcon} />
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
          <p className={ui.formatIntro}>Choose the depth that fits your team</p>
          <div className={ui.formatCards}>
            {formats.map((format) => (
              <article className={ui.formatCard} key={format.name}>
                <span className={ui.durationPill}>{format.duration}</span>
                <h3 className={ui.formatName}>{format.name}</h3>
                <p className={ui.formatBestFor}><strong>Best for:</strong> {format.bestFor}</p>
                <hr className={ui.formatDivider} />
                <ul className={ui.formatChecklist}>
                  {format.checklist.map((item) => (
                    <li key={item}>
                      <LineIcon name="check" className={ui.formatCheckIcon} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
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