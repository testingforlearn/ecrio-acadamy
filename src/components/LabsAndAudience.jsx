import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Clock, Layers } from 'lucide-react';
import { AUDIENCE_TABS, FAQS, PATHWAYS, TRACKS } from '../data/academyData';

export function CapstonesPage({ onNavigate }) {
  const [selectedTrackFilter, setSelectedTrackFilter] = useState('All');

  const visiblePathways = useMemo(() => {
    if (selectedTrackFilter === 'All') return PATHWAYS;
    return PATHWAYS.filter((p) => p.trackId === selectedTrackFilter);
  }, [selectedTrackFilter]);

  return (
    <section id="capstones" className="ea-section ea-section-dark ea-page-section">
      <div className="ea-container">
        <div className="ea-breadcrumb ea-breadcrumb-dark">
          <button
            type="button"
            className="ea-back-btn ea-back-btn-dark"
            onClick={() => onNavigate('/')}
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
          <span className="ea-breadcrumb-trail">Home / Pathway Capstones</span>
        </div>

        <div className="ea-section-head">
          <div>
            <span className="ea-section-tag">18 Real-World Capstone Systems</span>
            <h1>Pathway Capstones Across Every Engineering Track</h1>
            <p>
              Each pathway integrates its course projects into a final capstone system. Click any
              card to view the full pathway sequence and weekly schedule.
            </p>
          </div>
        </div>

        <div className="ea-explorer-track-tabs" style={{ marginBottom: '26px' }}>
          <button
            type="button"
            className={`ea-explorer-tab ${selectedTrackFilter === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedTrackFilter('All')}
          >
            All 18 Capstones
          </button>
          {TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              className={`ea-explorer-tab ${selectedTrackFilter === track.id ? 'active' : ''}`}
              onClick={() => setSelectedTrackFilter(track.id)}
            >
              {track.name} <small className="ea-mono">({track.id})</small>
            </button>
          ))}
        </div>

        <div className="ea-capstones-grid">
          {visiblePathways.map((pw) => (
            <article
              key={pw.id}
              className="ea-lab-card ea-clickable-card"
              onClick={() => onNavigate(`/pathways/${pw.id}`)}
            >
              <div className="ea-lab-header">
                <span className="ea-lab-badge">{pw.trackName}</span>
                <small className="ea-code-muted-dark">Pathway {pw.id}</small>
              </div>
              <h3>{pw.capstone}</h3>
              <div className="ea-lab-hw">
                <Layers size={15} /> Pathway: {pw.name}
              </div>
              <div className="ea-lab-hw">
                <Clock size={15} /> {pw.duration}
              </div>
              <div className="ea-lab-metrics">
                <span className="ea-lab-metric ea-lab-metric-found">
                  Foundation: {pw.segmentCounts.Foundation}
                </span>
                <span className="ea-lab-metric ea-lab-metric-enrich">
                  Enrichment: {pw.segmentCounts.Enrichment}
                </span>
                <span className="ea-lab-metric ea-lab-metric-spec">
                  Specialisation: {pw.segmentCounts.Specialisation}
                </span>
              </div>
              <div style={{ marginTop: '6px' }}>
                <span
                  className="ea-inline-link-btn"
                  style={{ color: '#ff6b5b', fontSize: '0.84rem' }}
                >
                  Inspect {pw.courseCount}-Course Sequence <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgramsAndFaqPage({ onNavigate, onOpenEnroll }) {
  const [audienceKey, setAudienceKey] = useState('enterprise');
  const [openFaq, setOpenFaq] = useState(0);
  const activeAudience = AUDIENCE_TABS[audienceKey];

  return (
    <>
      <section id="programs" className="ea-section ea-section-light ea-page-section">
        <div className="ea-container">
          <div className="ea-breadcrumb">
            <button type="button" className="ea-back-btn" onClick={() => onNavigate('/')}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <span className="ea-breadcrumb-trail">Home / Programs &amp; FAQ</span>
          </div>

          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Enterprise &amp; Academic Delivery</span>
              <h1>Designed for Engineering Teams, Universities &amp; Trainers</h1>
              <p>
                Adopt ready-to-run pathways and modular courses with clear weekly pacing and
                measurable project milestones.
              </p>
            </div>
          </div>

          <div className="ea-audience-box">
            <div>
              <div className="ea-audience-tabs" role="tablist" aria-label="Program Audience">
                <button
                  type="button"
                  className={`ea-audience-tab ${audienceKey === 'enterprise' ? 'active' : ''}`}
                  onClick={() => setAudienceKey('enterprise')}
                >
                  Engineering Teams
                </button>
                <button
                  type="button"
                  className={`ea-audience-tab ${audienceKey === 'university' ? 'active' : ''}`}
                  onClick={() => setAudienceKey('university')}
                >
                  Academic &amp; Labs
                </button>
              </div>

              <h3 style={{ fontSize: '1.55rem', marginBottom: '10px' }}>{activeAudience.title}</h3>
              <p style={{ color: '#475569', margin: 0 }}>{activeAudience.subtitle}</p>

              <ul className="ea-audience-list">
                {activeAudience.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button type="button" className="ea-btn ea-btn-primary" onClick={onOpenEnroll}>
                {activeAudience.cta}
              </button>
            </div>

            <div className="ea-cert-preview">
              <div className="ea-cert-seal">Curriculum Scope at a Glance</div>
              <h4>From Track to Module</h4>
              <p>
                Every pathway connects structured weekly courses directly to an end-to-end capstone
                system.
              </p>
              <div className="ea-cert-meta-grid">
                <div>
                  <span>Tracks</span>
                  <strong>6 Domain Tracks</strong>
                </div>
                <div>
                  <span>Pathways</span>
                  <strong>18 Guided Sequences</strong>
                </div>
                <div>
                  <span>Courses</span>
                  <strong>41 Modular Courses</strong>
                </div>
                <div>
                  <span>Modules</span>
                  <strong>131 Learning Units</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="ea-section">
        <div className="ea-container">
          <div className="ea-section-head" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <span className="ea-section-tag">Frequently Asked Questions</span>
              <h2>Answers for Students, Trainers &amp; Teams</h2>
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
    </>
  );
}

export default CapstonesPage;
