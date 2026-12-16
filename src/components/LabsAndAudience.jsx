import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { AUDIENCE_TABS, FAQS, PATHWAYS, SEGMENT_LEVELS, TRACKS } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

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
            <span className="ea-section-tag">18 Pathway Capstones (P01 – P18)</span>
            <h1>Real-World Capstone Systems Across Every Pathway</h1>
            <p>
              Each pathway integrates its Foundation, Enrichment, and Specialisation projects into a
              cohesive end-to-end engineering capstone. Click any card to inspect its pathway
              sequence.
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
              <span className="ea-mono">{track.id}</span> {track.name}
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
                <span className="ea-lab-badge">
                  {pw.trackId} • {pw.trackName}
                </span>
                <span className="ea-lab-sdk">{pw.id}</span>
              </div>
              <h3>{pw.capstone}</h3>
              <div className="ea-lab-hw">
                <Layers size={15} /> Pathway: {pw.name}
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

export function SegmentationPage({ onNavigate, onSelectSegment, onOpenEnroll }) {
  const [audienceKey, setAudienceKey] = useState('segmentation');
  const [openFaq, setOpenFaq] = useState(0);
  const activeAudience = AUDIENCE_TABS[audienceKey];

  return (
    <>
      <section className="ea-section ea-page-section">
        <div className="ea-container">
          <div className="ea-breadcrumb">
            <button type="button" className="ea-back-btn" onClick={() => onNavigate('/')}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <span className="ea-breadcrumb-trail">Home / Segmentation, Delivery &amp; FAQ</span>
          </div>

          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">3-Tier Curriculum Segmentation</span>
              <h1>Foundation, Enrichment &amp; Specialisation Explained</h1>
              <p>
                Every course is classified into one of three progressive segments. Click any stage
                card below to browse its courses in the catalog.
              </p>
            </div>
          </div>

          <div className="ea-testimonials-grid">
            {SEGMENT_LEVELS.map((seg) => (
              <article
                key={seg.id}
                className="ea-quote-card ea-clickable-card"
                onClick={() => onSelectSegment(seg.id)}
              >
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
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginTop: '10px',
                    }}
                  >
                    <span className="ea-quote-vertical" style={{ marginTop: 0 }}>
                      <Layers size={12} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                      {seg.courseCount} Unique Courses
                    </span>
                    <span className="ea-inline-link-btn ea-inline-link-primary">
                      View Courses <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="ea-section ea-section-light">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Curriculum Segmentation &amp; Delivery</span>
              <h2>Structured Around Foundation, Enrichment &amp; Specialisation</h2>
              <p>
                Designed for progressive mastery—whether onboarding engineering teams, structuring
                academic cohorts, or mapping prerequisite-aware technical pathways.
              </p>
            </div>
          </div>

          <div className="ea-audience-box">
            <div>
              <div className="ea-audience-tabs" role="tablist" aria-label="Program Overview">
                <button
                  type="button"
                  className={`ea-audience-tab ${audienceKey === 'segmentation' ? 'active' : ''}`}
                  onClick={() => setAudienceKey('segmentation')}
                >
                  3-Stage Segmentation
                </button>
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

              <button
                type="button"
                className="ea-btn ea-btn-primary"
                onClick={
                  audienceKey === 'segmentation'
                    ? () => onNavigate('/pathways')
                    : onOpenEnroll
                }
              >
                {activeAudience.cta}
              </button>
            </div>

            <div className="ea-cert-preview">
              <div className="ea-cert-seal">
                <Award size={16} /> Curriculum Progression Model
              </div>
              <h4>Track → Pathway → Course → Module</h4>
              <p>
                Every pathway transitions learners through three clearly defined competency stages
                toward a verified capstone system.
              </p>
              <div className="ea-cert-meta-grid">
                <div>
                  <span>Foundation (9 Courses)</span>
                  <strong>Foundational • F01–F09</strong>
                </div>
                <div>
                  <span>Enrichment (13 Courses)</span>
                  <strong>Intermediate • E01–E13</strong>
                </div>
                <div>
                  <span>Specialisation (19 Courses)</span>
                  <strong>Advanced • S01–S19</strong>
                </div>
                <div>
                  <span>Scope</span>
                  <strong>6 Tracks • 18 Pathways • 131 Modules</strong>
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
    </>
  );
}

export default CapstonesPage;
