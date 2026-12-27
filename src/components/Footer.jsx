import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.footerInner} siteContainer`}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.footerLogo}>
            <img src="/transparentLogo.png" alt="" aria-hidden="true" />
            <span>Tinted Technologies</span>
          </Link>
          <p>Azure and AI training for teams.</p>
        </div>

        <nav className={styles.footerColumn} aria-label="Workshops">
          <h2>Workshops</h2>
          <Link to="/#workshops">Workshops</Link>
          <Link to="/#how-it-works">How It Works</Link>
        </nav>

        <nav className={styles.footerColumn} aria-label="Company">
          <h2>Company</h2>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/#contact">Contact</Link>
        </nav>

        <div className={styles.footerColumn}>
          <h2>Tinted Learning</h2>
          <a href="https://tintedlearning.com">Learn free at Tinted Learning</a>
        </div>
      </div>

      <div className={`${styles.footerBottom} siteContainer`}>
        <a href="mailto:admin@tintedtechnologies.com">admin@tintedtechnologies.com</a>
        <span>&copy; 2026 Tinted Technologies LLC. All rights reserved.</span>
        <Link to="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}

export default Footer;
