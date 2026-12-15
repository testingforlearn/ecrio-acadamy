import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, GitBranch, Layers, X } from 'lucide-react';
import { COURSES } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function CourseModal({ course, onClose, onSelectPathway }) {
  const [enrolled, setEnrolled] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setEnrolled(false);
    setEmail('');
  }, [course?.id]);

  if (!course) return null;

  const fullCourse = COURSES.find((c) => c.id === course.id) || course;

  const handleEnroll = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEnrolled(true);
  };

  return (
    <div
      className="ea-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div className="ea-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ea-modal-head">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="ea-course-id ea-mono">{fullCourse.id}</span>
              <span className={`ea-seg-pill ${SEGMENT_CLASS[fullCourse.segment]}`}>
                {fullCourse.segment} • {fullCourse.levelLabel} Level
              </span>
            </div>
            <h3 id="course-modal-title" style={{ fontSize: '1.38rem', marginTop: '10px' }}>
              {fullCourse.title}
            </h3>
          </div>
          <button type="button" className="ea-modal-close" aria-label="Close modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="ea-modal-project-box">
          <span>Course Project / Programme Deliverable</span>
          <strong>{fullCourse.project}</strong>
        </div>

        <div className="ea-course-meta" style={{ marginBottom: '18px' }}>
          <span>
            <BookOpen size={14} /> {fullCourse.modules.length}{' '}
            {fullCourse.modules.length === 1 ? 'Ordered Module' : 'Ordered Modules'}
          </span>
          <span>
            <GitBranch size={14} /> Featured in {fullCourse.placements?.length || 1}{' '}
            {(fullCourse.placements?.length || 1) === 1 ? 'Pathway' : 'Pathways'}
          </span>
          <span className="ea-mono" style={{ fontWeight: 600 }}>
            {fullCourse.origin}
          </span>
        </div>

        <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Ordered Modules</h4>
        <ul className="ea-syllabus-list">
          {fullCourse.modules.map((mod) => (
            <li key={mod}>{mod}</li>
          ))}
        </ul>

        {fullCourse.placements && fullCourse.placements.length > 0 && (
          <>
            <h4 style={{ fontSize: '1rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={16} /> Included in Pathways
            </h4>
            <div className="ea-modal-pathways">
              {fullCourse.placements.map((pl) => (
                <button
                  key={`${pl.pathwayId}-${pl.seq}`}
                  type="button"
                  className="ea-modal-pathway-item"
                  onClick={() => onSelectPathway(pl.pathwayId)}
                >
                  <div>
                    <span className="ea-mono" style={{ fontWeight: 700, color: '#df382c' }}>
                      {pl.pathwayId}
                    </span>{' '}
                    <strong>{pl.pathwayName}</strong>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      {pl.trackId} • {pl.trackName} • Capstone: {pl.capstone}
                    </div>
                  </div>
                  <span className="ea-seq-badge">Seq {pl.seq}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {enrolled ? (
          <div
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              color: '#065f46',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginTop: '18px',
            }}
          >
            <CheckCircle2 size={20} />
            <div>
              <strong>Course Syllabus Requested!</strong>
              <div style={{ fontSize: '0.88rem' }}>
                Module breakdown for {fullCourse.id} ({fullCourse.title}) queued for {email}.
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleEnroll}
            style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '18px' }}
          >
            <input
              type="email"
              required
              placeholder="Enter work or student email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                minWidth: '220px',
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '0.92rem',
              }}
            />
            <button type="submit" className="ea-btn ea-btn-primary">
              Request Course Access
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
