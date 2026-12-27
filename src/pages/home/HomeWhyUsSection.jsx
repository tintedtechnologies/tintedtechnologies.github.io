import ui from './HomeSections.module.css';

const valueCards = [
  {
    title: 'Enterprise experience',
    description: 'Led by a former Microsoft Senior Solution Engineer with hands-on Azure and AI delivery experience.',
  },
  {
    title: 'Practical instruction',
    description: 'Teams learn through guided exercises based on real work.',
  },
  {
    title: 'Clear scope',
    description: 'Goals, deliverables and pricing are agreed in writing before work begins.',
  },
  {
    title: 'Lasting capability',
    description: 'Your team keeps the materials and skills to continue on its own.',
  },
];

function HomeWhyUsSection() {
  return (
    <section id="why-us" className={`${ui.sectionBase} ${ui.onWhite}`}>
      <div className={ui.whyUsInner}>
        <div className={ui.whyUsIntroBlock}>
          <h2 className={`${ui.sectionTitle} ${ui.whyUsTitle}`}>
            Enterprise training built for real work
          </h2>
          <p className={ui.whyUsIntro}>
            Tinted Technologies helps organizations build lasting Azure and AI skills. Every engagement is planned around your team&apos;s tools, skill level and business goals.
          </p>
        </div>
        <div className={ui.whyUsList}>
          {valueCards.map((card) => (
            <div className={ui.whyUsItem} key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeWhyUsSection;
