import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, GitBranch, Layers } from 'lucide-react';
import { COURSES } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function CourseDetailPage({ courseId, onNavigate }) {
  const [enrolled, setEnrolled] = useState(false);
  const [email, setEmail] = useState('');

  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];

  useEffect(() => {
    setEnrolled(false);
    setEmail('');
  }, [course.id]);

  const handleEnroll = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEnrolled(true);
  };

  return (
    <>
      <section className="ea-detail-hero">
        <div className="ea-container">
          <div className="ea-breadcrumb ea-breadcrumb-dark">
            <button
              type="button"
              className="ea-back-btn ea-back-btn-dark"
              onClick={() => onNavigate('/courses')}
            >
              <ArrowLeft size={16} /> Back to Catalog
            </button>
            <span className="ea-breadcrumb-trail">
              Home /{' '}
              <button type="button" className="ea-crumb-link" onClick={() => onNavigate('/courses')}>
                Courses
              </button>{' '}
              / {course.title} <small className="ea-code-muted-dark">(Course {course.id})</small>
            </span>
          </div>

          <div className="ea-detail-hero-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <span className={`ea-seg-pill ${SEGMENT_CLASS[course.segment]}`}>
                  {course.segment} • {course.levelLabel} Level
                </span>
                <span className="ea-sdk-chip">
                  <Clock size={13} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                  {course.duration}
                </span>
                <small className="ea-code-muted-dark">Course {course.id}</small>
              </div>
              <h1>{course.title}</h1>
              <p className="ea-hero-sub" style={{ marginBottom: 0 }}>
                <strong>Project Deliverable:</strong> {course.project}
              </p>
            </div>

            <div className="ea-detail-summary-card">
              <div className="ea-detail-stat-row">
                <div>
                  <span>Modules</span>
                  <strong>{course.modules.length}</strong>
                </div>
                <div>
                  <span>Est. Pace</span>
                  <strong>{course.estimatedWeeks} Wks</strong>
                </div>
                <div>
                  <span>Pathways</span>
                  <strong>{course.placements.length}</strong>
                </div>
              </div>
              <div style={{ marginTop: '14px', fontSize: '0.84rem', color: '#cbd5e1' }}>
                Estimated schedule: <strong style={{ color: '#f8fafc' }}>{course.duration}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ea-section ea-section-light">
        <div className="ea-container">
          <div className="ea-course-detail-layout">
            <div className="ea-detail-panel-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <BookOpen size={18} color="#df382c" />
                <h2 style={{ fontSize: '1.35rem' }}>
                  Ordered Modules ({course.modules.length})
                </h2>
              </div>
              <p style={{ color: '#475569', fontSize: '0.92rem', margin: '0 0 16px' }}>
                Estimated time: <strong>{course.duration}</strong> • Deliverable:{' '}
                <strong>{course.project}</strong>
              </p>
              <ul className="ea-syllabus-list">
                {course.moduleItems.map((mod, index) => (
                  <li
                    key={mod.raw}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="ea-seq-badge ea-mono">{index + 1}</span>
                      <strong>{mod.title}</strong>
                    </div>
                    {mod.code && <small className="ea-code-muted">Module {mod.code}</small>}
                  </li>
                ))}
              </ul>

              <div className="ea-course-access-box">
                <h3 style={{ fontSize: '1.08rem', marginBottom: '8px' }}>
                  Request Syllabus &amp; Course Access
                </h3>
                {enrolled ? (
                  <div
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#065f46',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <CheckCircle2 size={20} />
                    <div>
                      <strong>Course Syllabus Requested!</strong>
                      <div style={{ fontSize: '0.86rem' }}>
                        Module pack for {course.title} (Course {course.id}) queued for {email}.
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEnroll} className="ea-course-access-form">
                    <input
                      type="email"
                      required
                      placeholder="Enter work or student email..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button type="submit" className="ea-btn ea-btn-primary">
                      Request Course Access
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="ea-detail-panel-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <GitBranch size={18} color="#df382c" />
                <h2 style={{ fontSize: '1.35rem' }}>
                  Included in {course.placements.length}{' '}
                  {course.placements.length === 1 ? 'Pathway' : 'Pathways'}
                </h2>
              </div>
              <p style={{ color: '#475569', fontSize: '0.92rem', margin: '0 0 16px' }}>
                Click any pathway below to see where {course.title} fits in its sequence.
              </p>

              <div className="ea-modal-pathways">
                {course.placements.map((pl) => (
                  <button
                    key={`${pl.pathwayId}-${pl.seq}`}
                    type="button"
                    className="ea-modal-pathway-item"
                    onClick={() => onNavigate(`/pathways/${pl.pathwayId}`)}
                  >
                    <div>
                      <strong>{pl.pathwayName}</strong>{' '}
                      <small className="ea-code-muted">Pathway {pl.pathwayId}</small>
                      <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                        {pl.trackName} <small>(Track {pl.trackId})</small>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '2px' }}>
                        <Layers size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                        Capstone: {pl.capstone}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                      <span className="ea-seq-badge">Step {pl.seq}</span>
                      <ArrowRight size={15} color="#df382c" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
