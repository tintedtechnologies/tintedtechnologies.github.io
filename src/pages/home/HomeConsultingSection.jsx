import ui from './HomeSections.module.css';
import BookingButton from '../../components/BookingButton';

function HomeConsultingSection({ onBookScopingCall }) {
  return (
    <section id="consulting" className={`${ui.sectionBase} ${ui.consultingSection} ${ui.onBlue}`}>
      <div className={ui.consultingCompact}>
        <h2 className={`${ui.sectionTitle} ${ui.consultingTitle}`}>Need help beyond training?</h2>
        <p className={ui.consultingIntro}>
          We also support teams with Azure architecture, cost optimization and AI solution design. Every project is scoped and quoted after a free call.
        </p>
        <BookingButton className={ui.consultingButton} onRequest={onBookScopingCall} label="Talk to us" />
      </div>
    </section>
  );
}

export default HomeConsultingSection;