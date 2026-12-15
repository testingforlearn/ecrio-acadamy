import { useMemo, useState } from 'react';
import { BookOpen, Clock, Search } from 'lucide-react';
import { COURSES } from '../data/academyData';

const CATEGORIES = [
  'All Programs',
  'Edge AI (iota-e)',
  'Mobile SDK (iota-dm)',
  'Smart Glass XR (iota-dg)',
  '5G & IMS Comms',
  'Workshops & Labs',
];

const LEVELS = ['All Levels', 'Foundations', 'Intermediate', 'Advanced'];

export default function CourseCatalog({ activeCategory, onCategoryChange, onSelectCourse }) {
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [query, setQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const catMatch =
        activeCategory === 'All Programs' || course.category === activeCategory;
      const lvlMatch = selectedLevel === 'All Levels' || course.level === selectedLevel;
      const queryMatch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && lvlMatch && queryMatch;
    });
  }, [activeCategory, selectedLevel, query]);

  return (
    <section id="courses" className="ea-section ea-section-light">
      <div className="ea-container">
        <div className="ea-section-head">
          <div>
            <span className="ea-section-tag">Courses &amp; Hands-On Workshops</span>
            <h2>Industry-Ready SDK Training &amp; Live Lab Sprints</h2>
            <p>
              Filter by Ecrio SDK track, engineering level, or topic. Click any course to inspect the
              full module syllabus and reserve a sandbox seat.
            </p>
          </div>
        </div>

        <div className="ea-catalog-controls">
          <div className="ea-filter-row">
            <div className="ea-tabs" role="tablist" aria-label="Course Categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`ea-tab-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="ea-search-level">
              <div className="ea-search-box">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search ONNX, SLM, VoNR, PTT..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search courses"
                />
              </div>
              <select
                className="ea-select"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                aria-label="Filter by difficulty level"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>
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
              Try clearing your search filter or switching back to All Programs.
            </p>
            <button
              type="button"
              className="ea-btn ea-btn-outline-dark"
              onClick={() => {
                onCategoryChange('All Programs');
                setSelectedLevel('All Levels');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="ea-courses-grid">
            {filteredCourses.map((course) => (
              <article key={course.id} className="ea-course-card">
                <div className="ea-course-top">
                  <span className="ea-course-cat">{course.category}</span>
                  <span className="ea-course-level">{course.level}</span>
                </div>

                <h3>{course.title}</h3>
                <p className="ea-course-summary">{course.summary}</p>

                <div className="ea-tag-row">
                  {course.tags.map((tag) => (
                    <span key={tag} className="ea-tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="ea-course-meta">
                  <span>
                    <Clock size={14} /> {course.duration}
                  </span>
                  <span>
                    <BookOpen size={14} /> {course.format}
                  </span>
                </div>

                <div className="ea-course-actions">
                  <span className="ea-price-label">{course.price}</span>
                  <button
                    type="button"
                    className="ea-btn ea-btn-primary"
                    style={{ padding: '9px 15px', fontSize: '0.84rem' }}
                    onClick={() => onSelectCourse(course)}
                  >
                    Syllabus &amp; Enroll
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
