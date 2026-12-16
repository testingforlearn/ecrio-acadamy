import { useState } from 'react';
import { TRACKS } from '../data/academyData';
import ecrioLogo from '../assets/ecrio-logo.png';

export default function CommunityAndFooter({ showFooter = true, onNavigate, onSelectSegment }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    track: 'Artificial Intelligence & Machine Learning (Track T01)',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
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
                      <option key={track.id} value={`${track.name} (Track ${track.id})`}>
                        {track.name} (Track {track.id})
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
                <button
                  type="button"
                  className="ea-brand"
                  style={{ marginBottom: '12px', border: 'none', background: 'transparent', padding: 0 }}
                  onClick={() => onNavigate('/')}
                >
                  <img src={ecrioLogo} alt="Ecrio" className="ea-logo-img" />
                  <span className="ea-brand-divider" aria-hidden="true" />
                  <span className="ea-brand-pill">Academy</span>
                </button>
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
                      <button
                        type="button"
                        className="ea-footer-link-btn"
                        onClick={() => onNavigate(`/tracks/${t.id}`)}
                      >
                        {t.name} <small className="ea-code-muted">({t.id})</small>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5>More Tracks</h5>
                <ul>
                  {TRACKS.slice(3).map((t) => (
                    <li key={t.id}>
                      <button
                        type="button"
                        className="ea-footer-link-btn"
                        onClick={() => onNavigate(`/tracks/${t.id}`)}
                      >
                        {t.name} <small className="ea-code-muted">({t.id})</small>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5>Segmentation</h5>
                <ul>
                  <li>
                    <button
                      type="button"
                      className="ea-footer-link-btn"
                      onClick={() => onSelectSegment('Foundation')}
                    >
                      Foundation (Foundational • F01–F09)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="ea-footer-link-btn"
                      onClick={() => onSelectSegment('Enrichment')}
                    >
                      Enrichment (Intermediate • E01–E13)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="ea-footer-link-btn"
                      onClick={() => onSelectSegment('Specialisation')}
                    >
                      Specialisation (Advanced • S01–S19)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="ea-footer-link-btn"
                      onClick={() => onNavigate('/capstones')}
                    >
                      18 Pathway Capstones
                    </button>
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
