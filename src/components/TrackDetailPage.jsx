import { ArrowLeft, ArrowRight, Award, Clock } from 'lucide-react';
import { PATHWAYS, TRACKS } from '../data/academyData';

export default function TrackDetailPage({ trackId, onNavigate, onFilterTrackCourses }) {
  // All 6 Tracks Overview (#/tracks)
  if (!trackId) {
    return (
      <section className="ea-section ea-page-section">
        <div className="ea-container">
          <div className="ea-breadcrumb">
            <button type="button" className="ea-back-btn" onClick={() => onNavigate('/')}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <span className="ea-breadcrumb-trail">Home / Engineering Tracks</span>
          </div>

          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Step 1: Choose an Engineering Track</span>
              <h1>Explore All 6 Engineering Tracks</h1>
              <p>
                Select any track card below to view its pathways first, then explore courses and
                modules one level at a time.
              </p>
            </div>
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
    );
  }

  const track = TRACKS.find((t) => t.id === trackId) || TRACKS[0];
  const pathwaysInTrack = PATHWAYS.filter((p) => p.trackId === track.id);

  return (
    <>
      <section className="ea-detail-hero">
        <div className="ea-container">
          <div className="ea-breadcrumb ea-breadcrumb-dark">
            <button type="button" className="ea-back-btn ea-back-btn-dark" onClick={() => onNavigate('/')}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <span className="ea-breadcrumb-trail">
              Home /{' '}
              <button type="button" className="ea-crumb-link" onClick={() => onNavigate('/tracks')}>
                Tracks
              </button>{' '}
              / {track.name} <small className="ea-code-muted-dark">(Track {track.id})</small>
            </span>
          </div>

          <div className="ea-detail-hero-grid">
            <div>
              <span className="ea-section-tag" style={{ color: '#fca5a5' }}>
                {track.focus} • Track {track.id}
              </span>
              <h1>{track.name}</h1>
              <p className="ea-hero-sub" style={{ marginBottom: '20px' }}>
                {track.subtitle}
              </p>
              <button
                type="button"
                className="ea-btn ea-btn-outline-light"
                onClick={() => onFilterTrackCourses(track.id)}
              >
                Browse All {track.courseCount} Courses in This Track <ArrowRight size={16} />
              </button>
            </div>

            <div className="ea-detail-summary-card">
              <div className="ea-detail-stat-row">
                <div>
                  <span>Pathways</span>
                  <strong>{pathwaysInTrack.length}</strong>
                </div>
                <div>
                  <span>Courses</span>
                  <strong>{track.courseCount}</strong>
                </div>
                <div>
                  <span>Capstones</span>
                  <strong>{pathwaysInTrack.length}</strong>
                </div>
              </div>
              <div className="ea-detail-switcher">
                <span>Switch Track</span>
                <div className="ea-explorer-track-tabs">
                  {TRACKS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`ea-explorer-tab ${t.id === track.id ? 'active' : ''}`}
                      onClick={() => onNavigate(`/tracks/${t.id}`)}
                    >
                      {t.name.split(' ')[0]} <small className="ea-mono">({t.id})</small>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ea-section ea-section-light">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Step 2: Choose a Pathway</span>
              <h2>{pathwaysInTrack.length} Guided Pathways in {track.name}</h2>
              <p>
                Click any pathway card to open its step-by-step course sequence and weekly study
                pace.
              </p>
            </div>
          </div>

          <div className="ea-capstones-grid">
            {pathwaysInTrack.map((pw) => (
              <article
                key={pw.id}
                className="ea-course-card ea-clickable-card"
                onClick={() => onNavigate(`/pathways/${pw.id}`)}
              >
                <div className="ea-course-top">
                  <span className="ea-seq-badge">{pw.courseCount} Courses</span>
                  <small className="ea-code-muted">Pathway {pw.id}</small>
                </div>
                <h3>{pw.name}</h3>
                <p className="ea-course-summary" style={{ marginBottom: '12px' }}>
                  <Award size={14} style={{ verticalAlign: 'middle', marginRight: '5px', color: '#df382c' }} />
                  <strong>Capstone:</strong> {pw.capstone}
                </p>
                <div className="ea-course-meta">
                  <span>
                    <Clock size={14} /> {pw.duration}
                  </span>
                </div>
                <div className="ea-course-actions" style={{ marginTop: 'auto', paddingTop: '4px' }}>
                  <span className="ea-origin-label">
                    {pw.segmentCounts.Foundation}F • {pw.segmentCounts.Enrichment}E •{' '}
                    {pw.segmentCounts.Specialisation}S
                  </span>
                  <span className="ea-inline-link-btn ea-inline-link-primary">
                    View Courses <ArrowRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
