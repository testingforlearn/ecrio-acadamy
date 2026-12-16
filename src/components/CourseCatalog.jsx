import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock, GitBranch, Search } from 'lucide-react';
import { COURSES, PATHWAYS, TRACKS } from '../data/academyData';

const SEGMENTS = [
  { id: 'All', label: 'All Levels (41)' },
  { id: 'Foundation', label: 'Foundation • Foundational (9)' },
  { id: 'Enrichment', label: 'Enrichment • Intermediate (13)' },
  { id: 'Specialisation', label: 'Specialisation • Advanced (19)' },
];

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function CourseCatalog({
  activeTrack,
  onTrackChange,
  activePathway,
  onPathwayChange,
  activeSegment,
  onSegmentChange,
  onNavigate,
}) {
  const [query, setQuery] = useState('');

  const availablePathways = useMemo(() => {
    if (activeTrack === 'All') return PATHWAYS;
    return PATHWAYS.filter((p) => p.trackId === activeTrack);
  }, [activeTrack]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (activePathway !== 'All') {
      const pw = PATHWAYS.find((p) => p.id === activePathway);
      if (!pw) return [];
      return pw.entries
        .map((entry) => {
          const fullCourse = COURSES.find((c) => c.id === entry.courseId);
          return fullCourse ? { ...fullCourse, activeSeq: entry.seq } : null;
        })
        .filter(Boolean)
        .filter((course) => {
          const segMatch = activeSegment === 'All' || course.segment === activeSegment;
          const queryMatch =
            !q ||
            course.id.toLowerCase().includes(q) ||
            course.title.toLowerCase().includes(q) ||
            course.project.toLowerCase().includes(q) ||
            course.modules.some((m) => m.toLowerCase().includes(q));
          return segMatch && queryMatch;
        });
    }

    return COURSES.filter((course) => {
      const trackMatch = activeTrack === 'All' || course.trackIds.includes(activeTrack);
      const segMatch = activeSegment === 'All' || course.segment === activeSegment;
      const queryMatch =
        !q ||
        course.id.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q) ||
        course.project.toLowerCase().includes(q) ||
        course.modules.some((m) => m.toLowerCase().includes(q));
      return trackMatch && segMatch && queryMatch;
    });
  }, [activeTrack, activePathway, activeSegment, query]);

  return (
    <section id="courses" className="ea-section ea-section-light ea-page-section">
      <div className="ea-container">
        <div className="ea-breadcrumb">
          <button type="button" className="ea-back-btn" onClick={() => onNavigate('/')}>
            <ArrowLeft size={16} /> Back to Home
          </button>
          <span className="ea-breadcrumb-trail">Home / Course Catalog</span>
        </div>

        <div className="ea-section-head">
          <div>
            <span className="ea-section-tag">Full Course Catalog</span>
            <h1>41 Modular Courses with Weekly Time Estimates</h1>
            <p>
              Filter by Track, Pathway, or Learning Level. Click any course card to open its
              dedicated page with ordered modules and study schedule.
            </p>
          </div>
        </div>

        <div className="ea-catalog-controls">
          <div className="ea-tabs" role="tablist" aria-label="Filter by Track">
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'All'}
              className={`ea-tab-btn ${activeTrack === 'All' ? 'active' : ''}`}
              onClick={() => onTrackChange('All')}
            >
              All Tracks (6)
            </button>
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={activeTrack === track.id}
                className={`ea-tab-btn ${activeTrack === track.id ? 'active' : ''}`}
                onClick={() => onTrackChange(track.id)}
              >
                {track.name} <small className="ea-mono">({track.id})</small>
              </button>
            ))}
          </div>

          <div className="ea-filter-row">
            <div className="ea-tabs" role="tablist" aria-label="Filter by Level">
              {SEGMENTS.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSegment === seg.id}
                  className={`ea-tab-btn ea-tab-btn-sm ${activeSegment === seg.id ? 'active' : ''}`}
                  onClick={() => onSegmentChange(seg.id)}
                >
                  {seg.label}
                </button>
              ))}
            </div>

            <div className="ea-search-level">
              <div className="ea-search-box">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search Python, OpenVINO, MCP, ROS 2..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search courses and modules"
                />
              </div>

              <select
                className="ea-select"
                value={activePathway}
                onChange={(e) => onPathwayChange(e.target.value)}
                aria-label="Filter by Pathway"
              >
                <option value="All">All Pathways ({availablePathways.length})</option>
                {availablePathways.map((pw) => (
                  <option key={pw.id} value={pw.id}>
                    {pw.name} (Pathway {pw.id})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="ea-catalog-status">
          <span>
            Showing <strong>{filteredCourses.length}</strong>{' '}
            {filteredCourses.length === 1 ? 'course' : 'courses'}
            {activePathway !== 'All' && (
              <>
                {' '}
                in sequence order for <strong className="ea-mono">Pathway {activePathway}</strong>
              </>
            )}
          </span>
          {(activeTrack !== 'All' ||
            activePathway !== 'All' ||
            activeSegment !== 'All' ||
            query.trim() !== '') && (
            <button
              type="button"
              className="ea-inline-link-btn ea-inline-link-primary"
              onClick={() => {
                onTrackChange('All');
                onPathwayChange('All');
                onSegmentChange('All');
                setQuery('');
              }}
            >
              Reset All Filters
            </button>
          )}
        </div>

        {filteredCourses.length === 0 ? (
          <div
            style={{
              background: '#fff',
              padding: '42px 24px',
              borderRadius: '14px',
              textAlign: 'center',
              border: '1px solid #e2e8f0',
            }}
          >
            <h3 style={{ marginBottom: '8px' }}>No matching courses found</h3>
            <p style={{ color: '#475569', marginBottom: '16px' }}>
              Try clearing your search query or switching back to All Tracks and All Levels.
            </p>
            <button
              type="button"
              className="ea-btn ea-btn-outline-dark"
              onClick={() => {
                onTrackChange('All');
                onPathwayChange('All');
                onSegmentChange('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="ea-courses-grid">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="ea-course-card ea-clickable-card"
                onClick={() => onNavigate(`/courses/${course.id}`)}
              >
                <div className="ea-course-top">
                  <span className={`ea-seg-pill ${SEGMENT_CLASS[course.segment]}`}>
                    {course.segment} • {course.levelLabel}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {course.activeSeq && (
                      <span className="ea-seq-badge">Step {course.activeSeq}</span>
                    )}
                    <small className="ea-code-muted">Course {course.id}</small>
                  </div>
                </div>

                <h3>{course.title}</h3>
                <p className="ea-course-summary">{course.project}</p>

                <div className="ea-course-duration">
                  <Clock size={14} /> <span>{course.duration}</span>
                </div>

                <div className="ea-tag-row">
                  {course.moduleItems.slice(0, 3).map((mod) => (
                    <span key={mod.raw} className="ea-tag-chip">
                      {mod.title} <small>({mod.code})</small>
                    </span>
                  ))}
                  {course.moduleItems.length > 3 && (
                    <span className="ea-tag-chip">+{course.moduleItems.length - 3} more</span>
                  )}
                </div>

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
                  <span className="ea-origin-label">Tracks: {course.trackIds.join(', ')}</span>
                  <span className="ea-inline-link-btn ea-inline-link-primary">
                    View Modules <ArrowRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
