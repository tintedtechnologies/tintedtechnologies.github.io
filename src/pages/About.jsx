import { useSEO } from '../utils/useSEO';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import BookingButton from '../components/BookingButton';
import styles from '../App.module.css';
import pageStyles from './About.module.css';

const photoModules = import.meta.glob('../assets/jay-scott.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});
const aboutPhoto = Object.values(photoModules)[0];

function About() {
  useSEO({
    title: 'About',
    description: 'Learn how Tinted Technologies helps teams build lasting Azure and AI skills with clear, practical training shaped around their real work.',
    path: '/about',
  });

  return (
    <div className={styles.appContainer}>
      <Navigation />
      <main className={pageStyles.aboutPageMain}>
        <article className={`${pageStyles.aboutPageContent} siteContainer`}>
          <div className={`${pageStyles.aboutStory} ${aboutPhoto ? pageStyles.aboutStoryWithPhoto : ''}`}>
            {aboutPhoto && <img className={pageStyles.aboutPhoto} src={aboutPhoto} alt="Jay Scott, founder of Tinted Technologies" />}
            <div>
              <h1 className={pageStyles.aboutHeading}>Technology through a different lens</h1>
              <div className={pageStyles.aboutParagraphs}>
                <p>I&apos;m Jay Scott, founder of Tinted Technologies. I spent more than eight years at Microsoft helping organizations solve problems and build on Azure.</p>
                <p>In that work, I saw companies invest in powerful tools without giving their teams the time or training to use them well. Tinted Technologies was founded to close that gap.</p>
                <p>We teach teams to understand the technology they rely on. Every workshop is built around the work your people actually do, so they can apply it right away and keep building after we leave.</p>
              </div>
            </div>
          </div>

          <section className={pageStyles.beliefsSection}>
            <h2>What we believe</h2>
            <ul>
              <li><strong>Clarity comes first.</strong> Complex technology should be explained in plain language.</li>
              <li><strong>Practice makes it stick.</strong> People learn by doing the work, not watching it.</li>
              <li><strong>Skills should stay with your team.</strong> Good training makes you less dependent on us.</li>
            </ul>
          </section>

          <section className={pageStyles.aboutCta}>
            <h2>Let&apos;s plan your training</h2>
            <BookingButton className={pageStyles.aboutBookingButton} fallbackTo="/#contact" />
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export default About;
