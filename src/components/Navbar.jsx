import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ecrioLogo from '../assets/ecrio-logo.png';

export default function Navbar({ currentPath, onNavigate, onOpenEnroll }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', route: '/' },
    { label: 'Tracks', route: '/tracks' },
    { label: 'Pathways', route: '/pathways' },
    { label: 'Courses', route: '/courses' },
    { label: 'Capstones', route: '/capstones' },
    { label: 'Segmentation', route: '/segmentation' },
  ];

  const isActive = (route) => {
    if (route === '/') return currentPath === '/';
    return currentPath === route || currentPath.startsWith(`${route}/`);
  };

  const handleNav = (route) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="ea-navbar">
      <div className="ea-container ea-navbar-inner">
        <button
          type="button"
          className="ea-brand"
          style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer' }}
          aria-label="Ecrio Academy Home"
          onClick={() => handleNav('/')}
        >
          <img src={ecrioLogo} alt="Ecrio" className="ea-logo-img" />
          <span className="ea-brand-divider" aria-hidden="true" />
          <span className="ea-brand-pill">Academy</span>
        </button>

        <nav className="ea-nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.route}
              type="button"
              className={`ea-nav-link-btn ${isActive(item.route) ? 'active' : ''}`}
              onClick={() => handleNav(item.route)}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://ecrio.com/"
            target="_blank"
            rel="noreferrer"
            className="ea-nav-external"
          >
            <span>ecrio.com</span>
            <ArrowUpRight size={14} />
          </a>
        </nav>

        <div className="ea-nav-actions">
          <button
            type="button"
            className="ea-btn ea-btn-outline-dark ea-btn-nav"
            onClick={() => handleNav('/courses')}
          >
            Course Catalog
          </button>
          <button
            type="button"
            className="ea-btn ea-btn-primary ea-btn-nav"
            onClick={onOpenEnroll}
          >
            Request Access
          </button>
        </div>

        <button
          type="button"
          className="ea-mobile-toggle"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="ea-mobile-menu">
          {navItems.map((item) => (
            <button
              key={item.route}
              type="button"
              className={`ea-nav-link-btn ${isActive(item.route) ? 'active' : ''}`}
              style={{ justifyContent: 'flex-start', padding: '6px 0' }}
              onClick={() => handleNav(item.route)}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://ecrio.com/"
            target="_blank"
            rel="noreferrer"
            className="ea-nav-external"
            onClick={() => setMobileOpen(false)}
          >
            <span>ecrio.com</span>
            <ArrowUpRight size={14} />
          </a>
          <div className="ea-mobile-actions">
            <button
              type="button"
              className="ea-btn ea-btn-outline-dark"
              onClick={() => handleNav('/courses')}
            >
              Course Catalog
            </button>
            <button
              type="button"
              className="ea-btn ea-btn-primary"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnroll();
              }}
            >
              Request Access
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
