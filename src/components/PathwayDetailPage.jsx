import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, Clock, Layers } from 'lucide-react';
import { PATHWAYS, TRACKS } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function PathwayDetailPage({ pathwayId, onNavigate }) {
  const [trackFilter, setTrackFilter] = useState('All');

  // Pathways Overview Page (#/pathways)
  if (!pathwayId) {
    const visiblePathways =
      trackFilter === 'All'
        ? PATHWAYS
        : PATHWAYS.filter((p) => p.trackId === trackFilter);

    return (
      <section className="ea-section ea-page-section">
        <div className="ea-container">
          <div className="ea-breadcrumb">
            <button type="button" className="ea-back-btn" onClick={() => onNavigate('/')}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <span className="ea-breadcrumb-trail">Home / Pathways</span>
          </div>

          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Step 2: Choose a Pathway</span>
              <h1>18 Guided Engineering Pathways</h1>
              <p>
                Filter by track and click any pathway card to open its step-by-step course sequence
                and total estimated time.
              </p>
            </div>
          </div>

          <div className="ea-tabs" style={{ marginBottom: '26px' }}>
            <button
              type="button"
              className={`ea-tab-btn ${trackFilter === 'All' ? 'active' : ''}`}
              onClick={() => setTrackFilter('All')}
            >
              All Pathways (18)
            </button>
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                className={`ea-tab-btn ${trackFilter === track.id ? 'active' : ''}`}
                onClick={() => setTrackFilter(track.id)}
              >
                {track.name} <small className="ea-mono">({track.id})</small>
              </button>
            ))}
          </div>

          <div className="ea-capstones-grid">
            {visiblePathways.map((pw) => (
              <article
                key={pw.id}
                className="ea-course-card ea-clickable-card"
                onClick={() => onNavigate(`/pathways/${pw.id}`)}
              >
                <div className="ea-course-top">
                  <span className="ea-seq-badge">{pw.courseCount} Courses</span>
                  <small className="ea-code-muted">Pathway {pw.id}</small>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '6px' }}>
                  {pw.trackName} <small>(Track {pw.trackId})</small>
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
    );
  }

  // Dedicated Single Pathway Page (#/pathways/:pathwayId)
  const currentPathway = PATHWAYS.find((p) => p.id === pathwayId) || PATHWAYS[0];
  const siblingPathways = PATHWAYS.filter((p) => p.trackId === currentPathway.trackId);

  const groupedBySegment = ['Foundation', 'Enrichment', 'Specialisation'].map((segment) => ({
    segment,
    levelLabel:
      segment === 'Foundation'
        ? 'Foundational Level'
        : segment === 'Enrichment'
          ? 'Intermediate Level'
          : 'Advanced Level',
    items: currentPathway.entries.filter((entry) => entry.segment === segment),
  }));

  return (
    <section className="ea-section ea-section-dark ea-page-section">
      <div className="ea-container">
        <div className="ea-breadcrumb ea-breadcrumb-dark">
          <button
            type="button"
            className="ea-back-btn ea-back-btn-dark"
            onClick={() => onNavigate(`/tracks/${currentPathway.trackId}`)}
          >
            <ArrowLeft size={16} /> Back to {currentPathway.trackName}
          </button>
          <span className="ea-breadcrumb-trail">
            Home /{' '}
            <button
              type="button"
              className="ea-crumb-link"
              onClick={() => onNavigate(`/tracks/${currentPathway.trackId}`)}
            >
              {currentPathway.trackName}
            </button>{' '}
            / {currentPathway.name} <small className="ea-code-muted-dark">(Pathway {currentPathway.id})</small>
          </span>
        </div>

        <div className="ea-pathway-banner">
          <div>
            <div className="ea-pathway-banner-meta">
              <span>{currentPathway.trackName}</span>
              <span>•</span>
              <small>Track {currentPathway.trackId}</small>
              <span>•</span>
              <small>Pathway {currentPathway.id}</small>
            </div>
            <h1>{currentPathway.name}</h1>
            <p style={{ color: '#cbd5e1', margin: '8px 0 0', fontSize: '0.94rem' }}>
              {currentPathway.courseCount} ordered courses ({currentPathway.duration}). Click any
              course card to open its modules.
            </p>
          </div>

          <div className="ea-capstone-box">
            <Award size={20} color="#ff6b5b" />
            <div>
              <span>Pathway Capstone</span>
              <strong>{currentPathway.capstone}</strong>
            </div>
          </div>
        </div>

        <div className="ea-explorer-pathway-pills" style={{ marginBottom: '26px' }}>
          {siblingPathways.map((pw) => (
            <button
              key={pw.id}
              type="button"
              className={`ea-pathway-select-btn ${pw.id === currentPathway.id ? 'active' : ''}`}
              onClick={() => onNavigate(`/pathways/${pw.id}`)}
            >
              <span>{pw.name}</span>
              <small className="ea-pw-count">
                {pw.id} • {pw.courseCount} courses
              </small>
            </button>
          ))}
        </div>

        <div className="ea-stage-columns">
          {groupedBySegment.map((group) => (
            <div key={group.segment} className="ea-stage-col">
              <div className="ea-stage-col-head">
                <span className={`ea-seg-pill ${SEGMENT_CLASS[group.segment]}`}>
                  {group.segment}
                </span>
                <span className="ea-stage-level-sub">
                  {group.levelLabel} • {group.items.length}{' '}
                  {group.items.length === 1 ? 'Course' : 'Courses'}
                </span>
              </div>

              <div className="ea-stage-list">
                {group.items.map((item) => (
                  <button
                    key={`${currentPathway.id}-${item.seq}-${item.courseId}`}
                    type="button"
                    className="ea-seq-card"
                    onClick={() => onNavigate(`/courses/${item.courseId}`)}
                  >
                    <div className="ea-seq-card-top">
                      <span className="ea-seq-num">Step {item.seq}</span>
                      <small className="ea-code-muted-dark">Course {item.courseId}</small>
                    </div>
                    <h4>{item.courseName}</h4>
                    <p>{item.project}</p>
                    <div className="ea-seq-duration">
                      <Clock size={13} /> {item.duration}
                    </div>
                    <div className="ea-seq-card-foot">
                      <span>
                        <BookOpen size={13} /> {item.modules.length}{' '}
                        {item.modules.length === 1 ? 'Module' : 'Modules'}
                      </span>
                      <span>
                        <Layers size={13} /> View Modules →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
