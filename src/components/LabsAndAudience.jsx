import { useState } from 'react';
import { Award, CheckCircle2, Cpu } from 'lucide-react';
import { AUDIENCE_TABS, CAPSTONE_LABS } from '../data/academyData';

export default function LabsAndAudience({ onOpenEnroll }) {
  const [audienceKey, setAudienceKey] = useState('enterprise');
  const activeAudience = AUDIENCE_TABS[audienceKey];

  return (
    <>
      <section id="labs" className="ea-section ea-section-dark">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Capstone Projects &amp; Hardware Kits</span>
              <h2>Build Real-World Edge AI &amp; Tactical Comms Systems</h2>
              <p>
                Go beyond slides. Every track culminates in deploying a production-grade blueprint
                across edge gateways, Android field devices, Smart Glasses, and Private 5G cores.
              </p>
            </div>
          </div>

          <div className="ea-labs-grid">
            {CAPSTONE_LABS.map((lab) => (
              <article key={lab.id} className="ea-lab-card">
                <div className="ea-lab-header">
                  <span className="ea-lab-badge">{lab.badge}</span>
                  <span className="ea-lab-sdk">{lab.sdk}</span>
                </div>
                <h3>{lab.title}</h3>
                <div className="ea-lab-hw">
                  <Cpu size={15} /> Hardware Profile: {lab.hardware}
                </div>
                <p className="ea-lab-desc">{lab.description}</p>
                <div className="ea-lab-metrics">
                  {lab.metrics.map((metric) => (
                    <span key={metric} className="ea-lab-metric">
                      {metric}
                    </span>
                  ))}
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
              <span className="ea-section-tag">Ecosystem Enablement</span>
              <h2>Built for Enterprises, Universities &amp; Certified Engineers</h2>
              <p>
                Tailored training delivery for global system integrators, industrial operations
                teams, and academic research laboratories.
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
                  Enterprise &amp; Partners
                </button>
                <button
                  type="button"
                  className={`ea-audience-tab ${audienceKey === 'university' ? 'active' : ''}`}
                  onClick={() => setAudienceKey('university')}
                >
                  Universities &amp; Labs
                </button>
                <button
                  type="button"
                  className={`ea-audience-tab ${audienceKey === 'certification' ? 'active' : ''}`}
                  onClick={() => setAudienceKey('certification')}
                >
                  ECE Certification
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
              <div className="ea-cert-seal">
                <Award size={16} /> Verified Credential Preview
              </div>
              <h4>Ecrio Certified Engineer (ECE)</h4>
              <p>
                Awarded upon completing practical edge workload &amp; real-time IMS integration
                assessments in the Ecrio Academy sandbox.
              </p>
              <div className="ea-cert-meta-grid">
                <div>
                  <span>Specializations</span>
                  <strong>iota-e • iota-dm • iota-dg</strong>
                </div>
                <div>
                  <span>Validation Format</span>
                  <strong>Live Lab Practical</strong>
                </div>
                <div>
                  <span>Standards Covered</span>
                  <strong>3GPP / GSMA IMS &amp; ONNX</strong>
                </div>
                <div>
                  <span>Issued By</span>
                  <strong>Ecrio Academy, Cupertino</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
