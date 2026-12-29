import { Link, useLocation } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import BookingButton from '../components/BookingButton';
import styles from '../App.module.css';
import pageStyles from './NotFound.module.css';
import { useSEO } from '../utils/useSEO';

function NotFound() {
  const { pathname } = useLocation();
  useSEO({
    title: 'Page not found',
    description: 'The requested page could not be found.',
    path: pathname,
    robots: 'noindex, nofollow',
  });

  return (
    <div className={styles.appContainer}>
      <Navigation />
      <main className={pageStyles.notFoundMain}>
        <div className="siteContainer">
          <h1>We couldn&apos;t find that page</h1>
          <div className={pageStyles.notFoundActions}>
            <Link to="/" className={`${pageStyles.homeButton} buttonLink`}>Go to homepage</Link>
            <BookingButton className={pageStyles.proposalButton} fallbackTo="/#contact" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
