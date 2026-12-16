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
import { ECOSYSTEM_PARTNERS, SEGMENT_LEVELS, TRACKS } from '../data/academyData';

const TRACK_ICONS = {
  T01: Bot,
  T02: Cpu,
  T03: Network,
  T04: Layers,
  T05: Glasses,
  T06: Smartphone,
};

export default function HeroSection({ onNavigate, onSelectSegment, onOpenEnroll }) {
  return (
    <section id="top" className="ea-hero">
      <div className="ea-hero-grid-bg" />
      <div className="ea-container">
        <div className="ea-hero-layout">
          <div>
            <div className="ea-eyebrow">
              <Sparkles size={15} />
              Track → Pathway → Course → Module Curriculum
            </div>
            <h1>
              Structured Mastery from <span className="ea-gradient-text">Foundation</span> to
              Production Specialisation
            </h1>
            <p className="ea-hero-sub">
              Explore a prerequisite-aware engineering curriculum spanning <strong>6 tracks</strong>,{' '}
              <strong>18 guided pathways</strong>, <strong>41 modular courses</strong>, and{' '}
              <strong>131 ordered modules</strong>. Select any card to open its dedicated page.
            </p>

            <div className="ea-hero-actions">
              <button
                type="button"
                className="ea-btn ea-btn-primary"
                onClick={() => onNavigate('/pathways')}
              >
                Explore Pathways <ArrowRight size={17} />
              </button>
              <button type="button" className="ea-btn ea-btn-outline-light" onClick={onOpenEnroll}>
                Request Curriculum Access
              </button>
            </div>

            <div className="ea-hero-highlights">
              {SEGMENT_LEVELS.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => onSelectSegment(seg.id)}
                  className="ea-hero-segment-pill"
                  title={`Open ${seg.id} (${seg.level}) courses`}
                >
                  <CheckCircle2 size={15} color="#34d399" />
                  <span>
                    <strong>{seg.id}</strong> ({seg.level} • {seg.courseCount})
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="ea-hero-panel" aria-label="Curriculum Tracks Overview">
            <div className="ea-panel-header">
              <div>
                <div style={{ fontSize: '0.76rem', color: '#94a3b8', letterSpacing: '0.06em' }}>
                  CURRICULUM ARCHITECTURE
                </div>
                <strong style={{ fontSize: '1.04rem', color: '#f8fafc' }}>
                  6 Engineering Tracks (T01 – T06)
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
                          <span className="ea-mono" style={{ color: '#ff6b5b', marginRight: '6px' }}>
                            {track.id}
                          </span>
                          {track.name}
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
              <span>
                Prerequisite-aware progression: <strong>Foundation</strong> →{' '}
                <strong>Enrichment</strong> → <strong>Specialisation</strong>
              </span>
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
