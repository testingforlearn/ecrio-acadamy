import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/academyData';
import ecrioLogo from '../assets/ecrio-logo.png';

export default function CommunityAndFooter({ showFooter = true }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    track: 'Edge AI (iota-e)',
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
              <span className="ea-section-tag">Outcomes &amp; Voices</span>
              <h2>Trusted by Edge Architects &amp; Academic Pioneers</h2>
            </div>
          </div>

          <div className="ea-testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.name} className="ea-quote-card">
                <p className="ea-quote-text">&ldquo;{item.quote}&rdquo;</p>
                <div className="ea-quote-author">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                  <span className="ea-quote-vertical">{item.vertical}</span>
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
              <span className="ea-section-tag">Frequently Asked Questions</span>
              <h2>Everything You Need to Get Started</h2>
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
                Launch Your Cohort
              </span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', marginBottom: '12px' }}>
                Ready to Train Your Engineering Team on Ecrio Edge AI?
              </h2>
              <p style={{ color: '#cbd5e1', margin: 0 }}>
                Get instant access to the open foundation modules or request a private sandbox
                cohort for your enterprise or university lab.
              </p>
            </div>

            <form className="ea-cta-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div style={{ padding: '12px 4px' }}>
                  <strong style={{ color: '#34d399', display: 'block', marginBottom: '6px' }}>
                    Request Received for {formState.track}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#e2e8f0' }}>
                    Thank you, {formState.name}. Your Ecrio Academy sandbox invite and syllabus pack
                    have been queued for {formState.email}.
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
                    <option value="Edge AI (iota-e)">Track: Edge AI (iota-e)</option>
                    <option value="Mobile SDK (iota-dm)">Track: Mobile SDK (iota-dm)</option>
                    <option value="Smart Glass XR (iota-dg)">Track: Smart Glass XR (iota-dg)</option>
                    <option value="5G & IMS Comms">Track: 5G &amp; IMS Comms</option>
                    <option value="Enterprise / University Cohort">
                      Enterprise / University Cohort
                    </option>
                  </select>
                  <button type="submit" className="ea-btn ea-btn-primary">
                    Request Academy Access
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
                  Official training &amp; certification hub for Ecrio Edge AI Workload SDKs and
                  standards-compliant real-time communications.
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem' }}>
                  <MapPin size={15} color="#df382c" /> Cupertino, California
                </div>
              </div>

              <div>
                <h5>iota™ Product Suite</h5>
                <ul>
                  <li>
                    <a href="#tracks">iota-e Edge AI Framework</a>
                  </li>
                  <li>
                    <a href="#tracks">iota-dm Mobile AI SDK</a>
                  </li>
                  <li>
                    <a href="#tracks">iota-dg Smart Glass XR</a>
                  </li>
                  <li>
                    <a href="#labs">3GPP IMS &amp; PTT Core</a>
                  </li>
                </ul>
              </div>

              <div>
                <h5>Academy</h5>
                <ul>
                  <li>
                    <a href="#courses">Course Catalog</a>
                  </li>
                  <li>
                    <a href="#labs">Capstone Hardware Labs</a>
                  </li>
                  <li>
                    <a href="#programs">Enterprise Bootcamps</a>
                  </li>
                  <li>
                    <a href="#programs">University Partnerships</a>
                  </li>
                </ul>
              </div>

              <div>
                <h5>Industries</h5>
                <ul>
                  <li>
                    <a href="#labs">Manufacturing &amp; Logistics</a>
                  </li>
                  <li>
                    <a href="#labs">Oil, Gas &amp; Utilities</a>
                  </li>
                  <li>
                    <a href="#labs">Defense &amp; First Responders</a>
                  </li>
                  <li>
                    <a href="https://ecrio.com/" target="_blank" rel="noreferrer">
                      ecrio.com Main Site
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="ea-footer-bottom">
              <span>© {new Date().getFullYear()} Ecrio Inc. All rights reserved.</span>
              <span>Ready to integrate at ecrio.com/academy</span>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}
