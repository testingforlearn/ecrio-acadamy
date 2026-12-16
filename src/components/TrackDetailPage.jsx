import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, GitBranch, Layers } from 'lucide-react';
import { COURSES, PATHWAYS, TRACKS } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function TrackDetailPage({ trackId, onNavigate }) {
  const [segmentFilter, setSegmentFilter] = useState('All');

  // If no trackId specified (#/tracks), render the full 6-track overview page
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
              <span className="ea-section-tag">6 Engineering Tracks (T01 – T06)</span>
              <h1>Explore All Engineering Tracks</h1>
              <p>
                Select any track card below to view its dedicated pathways, prerequisite-aware
                courses, and capstones.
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
                    <span className="ea-track-badge ea-mono">{track.id}</span>
                    <span className="ea-track-sdk">
                      {pathwaysInTrack.length} Pathways • {track.courseCount} Courses
                    </span>
                  </div>
                  <h3>{track.name}</h3>
                  <p className="ea-track-sub">{track.subtitle}</p>

                  <div className="ea-segment-counts-row">
                    <span className="ea-seg-pill ea-seg-foundation">
                      Foundation: {track.segmentCounts.Foundation}
                    </span>
                    <span className="ea-seg-pill ea-seg-enrichment">
                      Enrichment: {track.segmentCounts.Enrichment}
                    </span>
                    <span className="ea-seg-pill ea-seg-specialisation">
                      Specialisation: {track.segmentCounts.Specialisation}
                    </span>
                  </div>

                  <div className="ea-track-meta">
                    <span className="ea-origin-label">{track.focus}</span>
                    <span className="ea-inline-link-btn ea-inline-link-primary">
                      Open Track <ArrowRight size={15} />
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
  const coursesInTrack = COURSES.filter(
    (c) =>
      c.trackIds.includes(track.id) &&
      (segmentFilter === 'All' || c.segment === segmentFilter)
  );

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
              / {track.id}
            </span>
          </div>

          <div className="ea-detail-hero-grid">
            <div>
              <span className="ea-section-tag" style={{ color: '#fca5a5' }}>
                Track {track.id} • {track.focus}
              </span>
              <h1>{track.name}</h1>
              <p className="ea-hero-sub" style={{ marginBottom: '20px' }}>
                {track.subtitle}
              </p>
              <div className="ea-segment-counts-row">
                <span className="ea-seg-pill ea-seg-foundation">
                  Foundation: {track.segmentCounts.Foundation} Courses
                </span>
                <span className="ea-seg-pill ea-seg-enrichment">
                  Enrichment: {track.segmentCounts.Enrichment} Courses
                </span>
                <span className="ea-seg-pill ea-seg-specialisation">
                  Specialisation: {track.segmentCounts.Specialisation} Courses
                </span>
              </div>
            </div>

            <div className="ea-detail-summary-card">
              <div className="ea-detail-stat-row">
                <div>
                  <span>Pathways</span>
                  <strong>{pathwaysInTrack.length}</strong>
                </div>
                <div>
                  <span>Unique Courses</span>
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
                      onClick={() => {
                        setSegmentFilter('All');
                        onNavigate(`/tracks/${t.id}`);
                      }}
                    >
                      <span className="ea-mono">{t.id}</span>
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
              <span className="ea-section-tag">Pathways in {track.id}</span>
              <h2>{pathwaysInTrack.length} Guided Pathways &amp; Capstones</h2>
              <p>Click any pathway card to inspect its prerequisite-aware course sequence.</p>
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
                  <span className="ea-course-id ea-mono">{pw.id}</span>
                  <span className="ea-seq-badge">{pw.courseCount} Courses</span>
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
                  <span className="ea-origin-label">{pw.trackId}</span>
                  <span className="ea-inline-link-btn ea-inline-link-primary">
                    View Sequence <ArrowRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ea-section">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Track Courses</span>
              <h2>Courses Included in {track.name}</h2>
              <p>Click any course card to view its ordered modules, deliverable, and pathways.</p>
            </div>

            <div className="ea-tabs">
              {['All', 'Foundation', 'Enrichment', 'Specialisation'].map((seg) => (
                <button
                  key={seg}
                  type="button"
                  className={`ea-tab-btn ea-tab-btn-sm ${segmentFilter === seg ? 'active' : ''}`}
                  onClick={() => setSegmentFilter(seg)}
                >
                  {seg === 'All' ? 'All Segments' : seg}
                </button>
              ))}
            </div>
          </div>

          <div className="ea-courses-grid">
            {coursesInTrack.map((course) => (
              <article
                key={course.id}
                className="ea-course-card ea-clickable-card"
                onClick={() => onNavigate(`/courses/${course.id}`)}
              >
                <div className="ea-course-top">
                  <span className="ea-course-id ea-mono">{course.id}</span>
                  <span className={`ea-seg-pill ${SEGMENT_CLASS[course.segment]}`}>
                    {course.segment} • {course.levelLabel}
                  </span>
                </div>
                <h3>{course.title}</h3>
                <p className="ea-course-summary">{course.project}</p>
                <div className="ea-course-meta">
                  <span>
                    <BookOpen size={14} /> {course.modules.length}{' '}
                    {course.modules.length === 1 ? 'Module' : 'Modules'}
                  </span>
                  <span>
                    <GitBranch size={14} /> {course.pathwayIds.length}{' '}
                    {course.pathwayIds.length === 1 ? 'Pathway' : 'Pathways'}
                  </span>
                </div>
                <div className="ea-course-actions">
                  <span className="ea-origin-label">
                    <Layers size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                    {course.origin}
                  </span>
                  <span className="ea-inline-link-btn ea-inline-link-primary">
                    Course Details <ArrowRight size={15} />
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
