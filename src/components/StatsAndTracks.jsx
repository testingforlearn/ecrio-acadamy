import { ArrowRight, Check } from 'lucide-react';
import { ACADEMY_STATS, LEARNING_TRACKS } from '../data/academyData';

export default function StatsAndTracks({ onFilterBySdk }) {
  return (
    <>
      <section className="ea-stats-section" aria-label="Academy Metrics">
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

      <section id="tracks" className="ea-section">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Structured Engineering Pathways</span>
              <h2>Four Role-Based Tracks from Edge Silicon to 5G Comms</h2>
              <p>
                Modeled on hands-on hardware-software mastery, each pathway guides engineers from
                SDK fundamentals to deploying resilient real-time industrial workflows.
              </p>
            </div>
            <a href="#courses" className="ea-btn ea-btn-outline-dark">
              Compare All Courses <ArrowRight size={16} />
            </a>
          </div>

          <div className="ea-tracks-grid">
            {LEARNING_TRACKS.map((track) => (
              <article key={track.id} className="ea-track-card">
                <div className="ea-track-top">
                  <span className="ea-track-badge">{track.badge}</span>
                  <span className="ea-track-sdk">{track.sdk}</span>
                </div>
                <h3>{track.title}</h3>
                <p className="ea-track-sub">{track.subtitle}</p>
                <ul className="ea-track-list">
                  {track.outcomes.map((point) => (
                    <li key={point}>
                      <Check size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="ea-track-meta">
                  <span>{track.duration}</span>
                  <button
                    type="button"
                    onClick={() => onFilterBySdk(track.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#df382c',
                      fontWeight: 700,
                      padding: 0,
                    }}
                  >
                    Filter Track →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
