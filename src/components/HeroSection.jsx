import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Glasses,
  Layers,
  Network,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { ECOSYSTEM_PARTNERS, TRACKS } from '../data/academyData';

const TRACK_ICONS = {
  T01: Bot,
  T02: Cpu,
  T03: Network,
  T04: Layers,
  T05: Glasses,
  T06: Smartphone,
};

export default function HeroSection({ onNavigate, onOpenEnroll }) {
  return (
    <section id="top" className="ea-hero">
      <div className="ea-hero-grid-bg" />
      <div className="ea-container">
        <div className="ea-hero-layout">
          <div>
            <div className="ea-eyebrow">
              <Sparkles size={15} />
              Guided Engineering Curriculum
            </div>
            <h1>
              Structured Mastery from <span className="ea-gradient-text">Core Foundations</span> to
              Production Systems
            </h1>
            <p className="ea-hero-sub">
              Follow a clear, step-by-step curriculum across <strong>6 engineering tracks</strong>,{' '}
              <strong>18 guided pathways</strong>, <strong>41 courses</strong>, and{' '}
              <strong>131 modules</strong>. Pick a track to explore its pathways, courses, weekly
              study pace, and modules one level at a time.
            </p>

            <div className="ea-hero-actions">
              <button
                type="button"
                className="ea-btn ea-btn-primary"
                onClick={() => onNavigate('/tracks')}
              >
                Explore Tracks <ArrowRight size={17} />
              </button>
              <button type="button" className="ea-btn ea-btn-outline-light" onClick={onOpenEnroll}>
                Request Curriculum Access
              </button>
            </div>

            <div className="ea-hero-highlights">
              <span>
                <CheckCircle2 size={16} color="#34d399" /> Beginner-Friendly Starting Paths
              </span>
              <span>
                <CheckCircle2 size={16} color="#34d399" /> Weekly Time Estimates Per Course
              </span>
              <span>
                <CheckCircle2 size={16} color="#34d399" /> 18 Real-World Capstones
              </span>
            </div>
          </div>

          <div className="ea-hero-panel" aria-label="Curriculum Tracks Overview">
            <div className="ea-panel-header">
              <div>
                <div style={{ fontSize: '0.76rem', color: '#94a3b8', letterSpacing: '0.06em' }}>
                  STEP-BY-STEP DISCOVERY
                </div>
                <strong style={{ fontSize: '1.04rem', color: '#f8fafc' }}>
                  6 Engineering Tracks
                </strong>
              </div>
              <span className="ea-live-dot">18 Pathways</span>
            </div>

            <div className="ea-sdk-stack ea-hero-tracks-list">
              {TRACKS.map((track) => {
                const Icon = TRACK_ICONS[track.id] || Cpu;
                return (
                  <button
                    key={track.id}
                    type="button"
                    className="ea-sdk-item"
                    onClick={() => onNavigate(`/tracks/${track.id}`)}
                    style={{ textAlign: 'left', width: '100%' }}
                  >
                    <div className="ea-sdk-item-left">
                      <span className="ea-sdk-icon">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h4>
                          {track.name}{' '}
                          <small className="ea-code-muted-dark">Track {track.id}</small>
                        </h4>
                        <p>{track.focus}</p>
                      </div>
                    </div>
                    <span className="ea-sdk-chip">{track.pathwayIds.length} Pathways</span>
                  </button>
                );
              })}
            </div>

            <div className="ea-panel-footer">
              <span>Click any track to view its pathways and estimated study pace.</span>
              <button
                type="button"
                className="ea-inline-link-btn"
                style={{ color: '#ff6b5b', fontWeight: 600, whiteSpace: 'nowrap' }}
                onClick={() => onNavigate('/courses')}
              >
                All 41 Courses →
              </button>
            </div>
          </div>
        </div>

        <div className="ea-partner-strip">
          <div className="ea-partner-label">
            Core Platforms, Runtimes &amp; Toolchains Covered Across Pathways
          </div>
          <div className="ea-partner-grid">
            {ECOSYSTEM_PARTNERS.map((partner) => (
              <div key={partner.name} className="ea-partner-pill">
                <strong>{partner.name}</strong>
                <span>{partner.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
