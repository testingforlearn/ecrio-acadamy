import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, Layers } from 'lucide-react';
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
              <span className="ea-section-tag">18 Guided Pathways (P01 – P18)</span>
              <h1>Prerequisite-Aware Engineering Pathways</h1>
              <p>
                Filter by track and click any pathway card to open its full ordered course
                sequence from Foundation through Enrichment to Specialisation and Capstone.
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
                <span className="ea-mono">{track.id}</span> {track.name}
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
                  <span className="ea-course-id ea-mono">{pw.id}</span>
                  <span className="ea-seq-badge">{pw.courseCount} Courses</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '6px' }}>
                  {pw.trackId} • {pw.trackName}
                </div>
                <h3>{pw.name}</h3>
                <p className="ea-course-summary" style={{ marginBottom: '12px' }}>
                  <Award size={14} style={{ verticalAlign: 'middle', marginRight: '5px', color: '#df382c' }} />
                  <strong>Capstone:</strong> {pw.capstone}
                </p>
                <div className="ea-segment-counts-row">
                  <span className="ea-seg-pill ea-seg-foundation">
                    Foundation: {pw.segmentCounts.Foundation}
                  </span>
                  <span className="ea-seg-pill ea-seg-enrichment">
                    Enrichment: {pw.segmentCounts.Enrichment}
                  </span>
                  <span className="ea-seg-pill ea-seg-specialisation">
                    Specialisation: {pw.segmentCounts.Specialisation}
                  </span>
                </div>
                <div className="ea-course-actions" style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  <span className="ea-origin-label">Ordered Sequence</span>
                  <span className="ea-inline-link-btn ea-inline-link-primary">
                    Open Pathway <ArrowRight size={15} />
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
            onClick={() => onNavigate('/pathways')}
          >
            <ArrowLeft size={16} /> All Pathways
          </button>
          <span className="ea-breadcrumb-trail">
            Home /{' '}
            <button
              type="button"
              className="ea-crumb-link"
              onClick={() => onNavigate(`/tracks/${currentPathway.trackId}`)}
            >
              {currentPathway.trackId}
            </button>{' '}
            / {currentPathway.id}
          </span>
        </div>

        <div className="ea-pathway-banner">
          <div>
            <div className="ea-pathway-banner-meta">
              <span className="ea-mono">{currentPathway.trackId}</span>
              <span>•</span>
              <span>{currentPathway.trackName}</span>
              <span>•</span>
              <span className="ea-mono">{currentPathway.id}</span>
            </div>
            <h1>{currentPathway.name}</h1>
            <p style={{ color: '#cbd5e1', margin: '8px 0 0', fontSize: '0.94rem' }}>
              {currentPathway.courseCount} ordered courses progressing from Foundation ({currentPathway.segmentCounts.Foundation}) → Enrichment ({currentPathway.segmentCounts.Enrichment}) → Specialisation ({currentPathway.segmentCounts.Specialisation}).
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
              <span className="ea-mono">{pw.id}</span>
              <span>{pw.name}</span>
              <span className="ea-pw-count">{pw.courseCount} courses</span>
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
                      <span className="ea-seq-num">Seq {item.seq}</span>
                      <span className="ea-mono ea-seq-code">{item.courseId}</span>
                    </div>
                    <h4>{item.courseName}</h4>
                    <p>{item.project}</p>
                    <div className="ea-seq-card-foot">
                      <span>
                        <BookOpen size={13} /> {item.modules.length}{' '}
                        {item.modules.length === 1 ? 'Module' : 'Modules'}
                      </span>
                      <span>
                        <Layers size={13} /> Open Course →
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
