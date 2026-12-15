import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ecrioLogo from '../assets/ecrio-logo.png';

export default function Navbar({ onOpenEnroll }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Tracks', href: '#tracks' },
    { label: 'Pathways', href: '#pathways' },
    { label: 'Courses', href: '#courses' },
    { label: 'Capstones', href: '#capstones' },
    { label: 'Segmentation', href: '#programs' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="ea-navbar">
      <div className="ea-container ea-navbar-inner">
        <a href="#top" className="ea-brand" aria-label="Ecrio Academy Home">
          <img src={ecrioLogo} alt="Ecrio" className="ea-logo-img" />
          <span className="ea-brand-divider" aria-hidden="true" />
          <span className="ea-brand-pill">Academy</span>
        </a>

        <nav className="ea-nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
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
          <a href="#courses" className="ea-btn ea-btn-outline-dark ea-btn-nav">
            Course Catalog
          </a>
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
            <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
              {item.label}
            </a>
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
            <a
              href="#courses"
              className="ea-btn ea-btn-outline-dark"
              onClick={() => setMobileOpen(false)}
            >
              Course Catalog
            </a>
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
