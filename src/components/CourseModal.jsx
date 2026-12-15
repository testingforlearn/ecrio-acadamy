import { useState } from 'react';
import { CheckCircle2, Clock, BookOpen, X } from 'lucide-react';

export default function CourseModal({ course, onClose }) {
  const [enrolled, setEnrolled] = useState(false);
  const [email, setEmail] = useState('');

  if (!course) return null;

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
            <span className="ea-course-cat">{course.category}</span>
            <h3 id="course-modal-title" style={{ fontSize: '1.4rem', marginTop: '8px' }}>
              {course.title}
            </h3>
          </div>
          <button type="button" className="ea-modal-close" aria-label="Close modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <p style={{ color: '#475569', marginTop: 0 }}>{course.summary}</p>

        <div className="ea-course-meta" style={{ marginBottom: '18px' }}>
          <span>
            <Clock size={14} /> {course.duration}
          </span>
          <span>
            <BookOpen size={14} /> {course.format}
          </span>
          <span className="ea-mono" style={{ fontWeight: 600 }}>
            {course.level}
          </span>
        </div>

        <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Module Syllabus</h4>
        <ul className="ea-syllabus-list">
          {course.syllabus.map((mod) => (
            <li key={mod}>{mod}</li>
          ))}
        </ul>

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
            }}
          >
            <CheckCircle2 size={20} />
            <div>
              <strong>Sandbox Seat Reserved!</strong>
              <div style={{ fontSize: '0.88rem' }}>
                Lab access link &amp; syllabus PDF sent to {email}.
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleEnroll} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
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
              Enroll &amp; Launch Sandbox
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
