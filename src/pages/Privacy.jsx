import { useSEO } from '../utils/useSEO';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import styles from '../App.module.css';
import pageStyles from './Privacy.module.css';

function Privacy() {
  useSEO({
    title: 'Privacy',
    description: 'Privacy information for the Tinted Technologies website and its contact form.',
    path: '/privacy',
  });

  return (
    <div className={styles.appContainer}>
      <Navigation />
      <main className={pageStyles.privacyMain}>
        <article className="siteContainer">
          <h1>Privacy</h1>
          <p className={pageStyles.effectiveDate}>Effective date: December 27, 2026</p>
          <p className={pageStyles.privacyIntro}>
            This page describes the information handled by the current Tinted Technologies website.
          </p>

          <section>
            <h2>Contact form</h2>
            <p>The form collects your name, work email, company and team size as required fields. Workshop of interest, budget range and message are optional.</p>
            <p>When you submit the form, your answers are sent to us through Google Forms. Please don&apos;t include confidential information in your message.</p>
            <p>We use your answers only to respond to your request and prepare a proposal. We don&apos;t sell your information. Only Tinted Technologies can access form responses, and we keep them for up to 24 months unless you ask us to delete them sooner or we need them for an active client agreement.</p>
            <p>To request a copy or deletion of your information, email <a href="mailto:admin@tintedtechnologies.com">admin@tintedtechnologies.com</a>.</p>
          </section>

          <section>
            <h2>Website operation</h2>
            <p>Our site loads its font from Google Fonts, which may receive your IP address. Our hosting provider may keep standard request logs for security and reliability.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export default Privacy;
