import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Compass, Menu, Sparkles, X } from 'lucide-react';
import ecrioLogo from '../assets/ecrio-logo.png';
import { BEGINNER_SUGGESTIONS, MEGA_MENU_GOALS, TRACKS } from '../data/academyData';

export default function Navbar({ currentPath, onNavigate, onSelectSegment, onOpenEnroll }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const navRef = useRef(null);

  const navItems = [
    { label: 'Home', route: '/' },
    { label: 'Tracks', route: '/tracks' },
    { label: 'Pathways', route: '/pathways' },
    { label: 'Courses', route: '/courses' },
    { label: 'Capstones', route: '/capstones' },
    { label: 'Programs', route: '/programs' },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isActive = (route) => {
    if (route === '/') return currentPath === '/';
    return currentPath === route || currentPath.startsWith(`${route}/`);
  };

  const handleNav = (route) => {
    setMobileOpen(false);
    setMobileExploreOpen(false);
    setMegaOpen(false);
    onNavigate(route);
  };

  const handleSuggestion = (item) => {
    setMobileOpen(false);
    setMobileExploreOpen(false);
    setMegaOpen(false);
    if (item.route) {
      onNavigate(item.route);
    } else if (item.segment) {
      onSelectSegment(item.segment);
    } else if (item.scrollTo) {
      if (currentPath !== '/') {
        onNavigate('/');
        setTimeout(() => {
          const el = document.getElementById(item.scrollTo);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        const el = document.getElementById(item.scrollTo);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      ref={navRef}
      className="ea-navbar"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="ea-container ea-navbar-inner">
        <div className="ea-nav-left">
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

          <button
            type="button"
            className={`ea-explore-trigger ea-desktop-only ${megaOpen ? 'open' : ''}`}
            aria-expanded={megaOpen}
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen((prev) => !prev)}
          >
            <Compass size={15} />
            <span>Explore</span>
            <ChevronDown size={14} className={megaOpen ? 'ea-rotated' : ''} />
          </button>
        </div>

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

      {/* Coursera-style Mega Menu */}
      {megaOpen && (
        <div className="ea-mega-menu" role="region" aria-label="Explore Curriculum Mega Menu">
          <div className="ea-container ea-mega-grid">
            <div className="ea-mega-col">
              <div className="ea-mega-col-title">Explore by Goal</div>
              <div className="ea-mega-list">
                {MEGA_MENU_GOALS.map((goal) => (
                  <button
                    key={goal.title}
                    type="button"
                    className="ea-mega-item"
                    onClick={() => handleNav(goal.route)}
                  >
                    <strong>{goal.title}</strong>
                    <span>{goal.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ea-mega-col">
              <div className="ea-mega-col-title">Explore by Track</div>
              <div className="ea-mega-list">
                {TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    className="ea-mega-item"
                    onClick={() => handleNav(`/tracks/${track.id}`)}
                  >
                    <strong>
                      {track.name}{' '}
                      <small className="ea-code-muted">Track {track.id}</small>
                    </strong>
                    <span>
                      {track.pathwayIds.length} Pathways • {track.courseCount} Courses
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ea-mega-col ea-mega-col-highlight">
              <div className="ea-mega-col-title">
                <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: '5px', color: '#df382c' }} />
                New to This? Start Here
              </div>
              <div className="ea-mega-list">
                {BEGINNER_SUGGESTIONS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="ea-mega-item ea-mega-item-soft"
                    onClick={() => handleSuggestion(item)}
                  >
                    <strong>
                      {item.title} <ArrowRight size={13} style={{ verticalAlign: 'middle' }} />
                    </strong>
                    <span>{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="ea-mobile-menu">
          <button
            type="button"
            className={`ea-explore-trigger ${mobileExploreOpen ? 'open' : ''}`}
            style={{ width: '100%', justifyContent: 'space-between' }}
            aria-expanded={mobileExploreOpen}
            onClick={() => setMobileExploreOpen((prev) => !prev)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
              <Compass size={15} /> Explore by Goal, Track &amp; Beginner Paths
            </span>
            <ChevronDown size={15} className={mobileExploreOpen ? 'ea-rotated' : ''} />
          </button>

          {mobileExploreOpen && (
            <div className="ea-mobile-explore-panel">
              <div className="ea-mega-col-title" style={{ marginBottom: '6px' }}>
                Explore by Track
              </div>
              <div className="ea-mobile-explore-grid">
                {TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    className="ea-mobile-suggest-link"
                    onClick={() => handleNav(`/tracks/${track.id}`)}
                  >
                    <strong>
                      {track.name} <small className="ea-code-muted">({track.id})</small>
                    </strong>
                    <span>
                      {track.pathwayIds.length} Pathways • {track.courseCount} Courses
                    </span>
                  </button>
                ))}
              </div>

              <div className="ea-mega-col-title" style={{ margin: '12px 0 6px' }}>
                New to This? Start Here
              </div>
              <div className="ea-mobile-explore-grid">
                {BEGINNER_SUGGESTIONS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="ea-mobile-suggest-link"
                    onClick={() => handleSuggestion(item)}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {navItems.map((item) => (
            <button
              key={item.route}
              type="button"
              className={`ea-nav-link-btn ${isActive(item.route) ? 'active' : ''}`}
              style={{ justifyContent: 'flex-start', padding: '7px 0' }}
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
