import { ArrowRight, Info, Layers } from 'lucide-react';
import { ACADEMY_STATS, CODE_GUIDE, SEGMENT_LEVELS, TRACKS, PATHWAYS } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function StatsAndTracks({ onNavigate, onSelectSegment }) {
  return (
    <>
      <section className="ea-stats-section" aria-label="Curriculum Metrics">
        <div className="ea-container ea-stats-grid">
          {ACADEMY_STATS.map((stat) => (
            <div key={stat.label} className="ea-stat-card">
              <div className="ea-stat-value">{stat.value}</div>
              <div className="ea-stat-label">{stat.label}</div>
              <div className="ea-stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="ea-code-guide-strip" aria-label="Curriculum Code Reference">
        <div className="ea-container ea-code-guide-inner">
          <span className="ea-code-guide-label">
            <Info size={15} /> Quick Code Guide:
          </span>
          <div className="ea-code-guide-items">
            {CODE_GUIDE.map((item) => (
              <span key={item.prefix} className="ea-code-guide-item">
                <strong className="ea-mono">{item.prefix}</strong> = {item.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="tracks" className="ea-section">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Step 1: Choose an Engineering Track</span>
              <h2>6 Simple Tracks to Start Your Learning Journey</h2>
              <p>
                Click any track card to view its pathways, then drill down into individual courses,
                weekly study pace, and modules one level at a time.
              </p>
            </div>
            <button
              type="button"
              className="ea-btn ea-btn-outline-dark"
              onClick={() => onNavigate('/courses')}
            >
              Browse All 41 Courses <ArrowRight size={16} />
            </button>
          </div>

          <div className="ea-tracks-grid-6">
            {TRACKS.map((track) => {
              const pathwaysInTrack = PATHWAYS.filter((p) => p.trackId === track.id);
              return (
                <article
                  key={track.id}
                  className="ea-track-card ea-clickable-card"
                  onClick={() => onNavigate(`/tracks/${track.id}`)}
                >
                  <div className="ea-track-top">
                    <span className="ea-track-sdk">
                      {pathwaysInTrack.length} Pathways • {track.courseCount} Courses
                    </span>
                    <small className="ea-code-muted">Track {track.id}</small>
                  </div>
                  <h3>{track.name}</h3>
                  <p className="ea-track-sub" style={{ flex: 1 }}>
                    {track.subtitle}
                  </p>

                  <div className="ea-track-meta">
                    <span className="ea-origin-label">{track.focus}</span>
                    <span className="ea-inline-link-btn ea-inline-link-primary">
                      View Pathways <ArrowRight size={15} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="levels" className="ea-section ea-section-light">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">How Every Pathway Progresses</span>
              <h2>Three Learning Levels: Foundation, Enrichment &amp; Specialisation</h2>
              <p>
                Every pathway is organised into three clear stages so students, trainers, and teams
                always know where to begin and what comes next.
              </p>
            </div>
          </div>

          <div className="ea-testimonials-grid">
            {SEGMENT_LEVELS.map((seg) => (
              <article
                key={seg.id}
                className="ea-quote-card ea-clickable-card"
                onClick={() => onSelectSegment(seg.id)}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '14px',
                    }}
                  >
                    <span className={`ea-seg-pill ${SEGMENT_CLASS[seg.id]}`}>{seg.stage}</span>
                    <small className="ea-code-muted">{seg.codeRange}</small>
                  </div>
                  <h3 style={{ fontSize: '1.22rem', marginBottom: '8px' }}>{seg.level}</h3>
                  <p className="ea-quote-text" style={{ marginBottom: '12px' }}>
                    {seg.summary}
                  </p>
                </div>

                <div className="ea-quote-author">
                  <strong>Typical Project Deliverables</strong>
                  <span>{seg.deliverables}</span>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginTop: '12px',
                    }}
                  >
                    <span className="ea-quote-vertical" style={{ marginTop: 0 }}>
                      <Layers size={12} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                      {seg.courseCount} Courses
                    </span>
                    <span className="ea-inline-link-btn ea-inline-link-primary">
                      Browse {seg.id} <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
