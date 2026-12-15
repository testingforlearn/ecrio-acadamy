import { useState } from 'react';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { FAQS, SEGMENT_LEVELS, TRACKS } from '../data/academyData';
import ecrioLogo from '../assets/ecrio-logo.png';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function CommunityAndFooter({ showFooter = true }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    track: 'T01: Artificial Intelligence & Machine Learning',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="ea-section">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">3-Tier Curriculum Segmentation</span>
              <h2>Foundation, Enrichment &amp; Specialisation Explained</h2>
              <p>
                Every course is classified into one of three progressive segments, ensuring clean
                advancement from Foundational prerequisites to Intermediate Enrichment and Advanced
                Specialisation.
              </p>
            </div>
          </div>

          <div className="ea-testimonials-grid">
            {SEGMENT_LEVELS.map((seg) => (
              <article key={seg.id} className="ea-quote-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '14px',
                    }}
                  >
                    <span className={`ea-seg-pill ${SEGMENT_CLASS[seg.id]}`}>{seg.stage}</span>
                    <span className="ea-mono" style={{ fontSize: '0.78rem', color: '#4b5563' }}>
                      {seg.codeRange}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.22rem', marginBottom: '8px' }}>{seg.level}</h3>
                  <p className="ea-quote-text" style={{ marginBottom: '12px' }}>
                    {seg.summary}
                  </p>
                </div>

                <div className="ea-quote-author">
                  <strong>Typical Project Deliverables</strong>
                  <span>{seg.deliverables}</span>
                  <span className="ea-quote-vertical">
                    <Layers size={12} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                    {seg.courseCount} Unique Courses
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="ea-section ea-section-light">
        <div className="ea-container">
          <div className="ea-section-head" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <span className="ea-section-tag">Curriculum FAQ</span>
              <h2>How Tracks, Pathways &amp; Segments Work</h2>
            </div>
          </div>

          <div className="ea-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="ea-faq-item">
                  <button
                    type="button"
                    className="ea-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="ea-faq-body">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="enroll" className="ea-section">
        <div className="ea-container">
          <div className="ea-cta-banner">
            <div>
              <span className="ea-section-tag" style={{ color: '#fca5a5' }}>
                Start Your Pathway
              </span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', marginBottom: '12px' }}>
                Ready to Launch a Track or Custom Engineering Cohort?
              </h2>
              <p style={{ color: '#cbd5e1', margin: 0 }}>
                Choose any of the 6 tracks across AI &amp; ML, Edge HPC, Industrial IoT, Robotics,
                Extended Reality, or Software Engineering and receive the full pathway syllabus.
              </p>
            </div>

            <form className="ea-cta-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div style={{ padding: '12px 4px' }}>
                  <strong style={{ color: '#34d399', display: 'block', marginBottom: '6px' }}>
                    Request Received for {formState.track}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#e2e8f0' }}>
                    Thank you, {formState.name}. Curriculum details and pathway schedule for{' '}
                    {formState.track} have been queued for {formState.email}.
                  </p>
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work or University Email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                  <select
                    value={formState.track}
                    onChange={(e) => setFormState({ ...formState, track: e.target.value })}
                    aria-label="Preferred Track"
                  >
                    {TRACKS.map((track) => (
                      <option key={track.id} value={`${track.id}: ${track.name}`}>
                        {track.id}: {track.name}
                      </option>
                    ))}
                    <option value="Full Curriculum (All 6 Tracks & 18 Pathways)">
                      Full Curriculum (All 6 Tracks &amp; 18 Pathways)
                    </option>
                  </select>
                  <button type="submit" className="ea-btn ea-btn-primary">
                    Request Curriculum Access
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {showFooter && (
        <footer className="ea-footer">
          <div className="ea-container">
            <div className="ea-footer-grid">
              <div>
                <div className="ea-brand" style={{ marginBottom: '12px' }}>
                  <img src={ecrioLogo} alt="Ecrio" className="ea-logo-img" />
                  <span className="ea-brand-divider" aria-hidden="true" />
                  <span className="ea-brand-pill">Academy</span>
                </div>
                <p style={{ fontSize: '0.88rem', maxWidth: '320px', margin: '0 0 14px' }}>
                  Structured engineering education spanning 6 Tracks, 18 Pathways, 41 Courses, and
                  131 ordered Modules from Foundation to Specialisation.
                </p>
              </div>

              <div>
                <h5>Engineering Tracks</h5>
                <ul>
                  {TRACKS.slice(0, 3).map((t) => (
                    <li key={t.id}>
                      <a href="#tracks">
                        {t.id} {t.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5>More Tracks</h5>
                <ul>
                  {TRACKS.slice(3).map((t) => (
                    <li key={t.id}>
                      <a href="#tracks">
                        {t.id} {t.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5>Segmentation</h5>
                <ul>
                  <li>
                    <a href="#courses">Foundation (Foundational • F01–F09)</a>
                  </li>
                  <li>
                    <a href="#courses">Enrichment (Intermediate • E01–E13)</a>
                  </li>
                  <li>
                    <a href="#courses">Specialisation (Advanced • S01–S19)</a>
                  </li>
                  <li>
                    <a href="#capstones">18 Pathway Capstones</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="ea-footer-bottom">
              <span>© {new Date().getFullYear()} Ecrio Academy. All rights reserved.</span>
              <span>Track → Pathway → Course → Module Curriculum</span>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}
