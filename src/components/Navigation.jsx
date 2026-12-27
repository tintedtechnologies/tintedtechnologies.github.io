import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BookingButton from './BookingButton';
import styles from '../App.module.css';

const logo = '/transparentLogo.png';

const Navigation = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleAnchorClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const closeMenu = () => setMenuOpen(false);
  const homeAnchorItems = [
    { label: 'Workshops', id: 'workshops' },
    { label: 'How It Works', id: 'how-it-works' },
    { label: 'Why Us', id: 'why-us' },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={`${styles.navInner} siteContainer`}>
        <Link
          to="/"
          className={styles.navBrandTitle}
          onClick={() => {
            setMenuOpen(false);
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img src={logo} alt="" className={styles.navLogo} aria-hidden="true" />
          <span>Tinted <span className={styles.navBrandAccent}>Technologies</span></span>
        </Link>

        <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
          {homeAnchorItems.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className={styles.navLink}
              onClick={location.pathname === '/' ? (event) => handleAnchorClick(event, item.id) : closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/about"
            className={`${styles.navLink} ${location.pathname === '/about' ? styles.navLinkActive : ''}`}
            onClick={closeMenu}
          >
            About
          </Link>
          <Link
            to="/blog"
            className={`${styles.navLink} ${location.pathname === '/blog' || location.pathname.startsWith('/blog/') ? styles.navLinkActive : ''}`}
            onClick={closeMenu}
          >
            Blog
          </Link>
          <BookingButton className={styles.navProposalButton} fallbackTo="/#contact" />
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.hamburgerLineTop : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.hamburgerLineMiddle : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.hamburgerLineBottom : ''}`}></span>
        </button>
      </div>
      {menuOpen && <div className={styles.navOverlay} onClick={closeMenu}></div>}
    </nav>
  );
};

export default Navigation;
