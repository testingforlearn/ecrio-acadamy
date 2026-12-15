import { ArrowRight, CheckCircle2, Cpu, Glasses, Radio, Smartphone, Sparkles } from 'lucide-react';
import { ECOSYSTEM_PARTNERS } from '../data/academyData';

export default function HeroSection({ onSelectTrack, onOpenEnroll }) {
  const sdkPreview = [
    {
      id: 'iota-e',
      icon: Cpu,
      name: 'iota-e Edge AI Framework',
      desc: 'ONNX Vision, Predictive Maintenance & Edge Gateways',
      chip: 'Intel • NVIDIA • Qualcomm',
    },
    {
      id: 'iota-dm',
      icon: Smartphone,
      name: 'iota-dm Mobile AI SDK',
      desc: 'On-Device SLMs, Android Frontline & VoNR / PTT',
      chip: 'Android + NPU',
    },
    {
      id: 'iota-dg',
      icon: Glasses,
      name: 'iota-dg Smart Glass XR SDK',
      desc: 'Hands-Free Spatial Overlays & Real-Time Alerts',
      chip: 'Wearable XR',
    },
  ];

  return (
    <section id="top" className="ea-hero">
      <div className="ea-hero-grid-bg" />
      <div className="ea-container">
        <div className="ea-hero-layout">
          <div>
            <div className="ea-eyebrow">
              <Sparkles size={15} />
              Ecrio Academy • Edge AI &amp; Mission-Critical Comms
            </div>
            <h1>
              Master <span className="ea-gradient-text">Edge AI Workloads</span> &amp; Real-Time
              Communications
            </h1>
            <p className="ea-hero-sub">
              Practical, sandbox-driven engineering certification for building production Edge AI
              pipelines, on-device Small Language Models, Smart Glass XR apps, and 3GPP IMS /
              Private 5G communications with Ecrio&apos;s <code>iota</code> suite.
            </p>

            <div className="ea-hero-actions">
              <a href="#courses" className="ea-btn ea-btn-primary">
                Explore Programs <ArrowRight size={17} />
              </a>
              <button type="button" className="ea-btn ea-btn-outline-light" onClick={onOpenEnroll}>
                Book Enterprise Bootcamp
              </button>
            </div>

            <div className="ea-hero-highlights">
              <span>
                <CheckCircle2 size={16} color="#34d399" /> Cloud Edge Sandboxes Included
              </span>
              <span>
                <CheckCircle2 size={16} color="#34d399" /> Ecrio Certified Engineer (ECE)
              </span>
              <span>
                <CheckCircle2 size={16} color="#34d399" /> Cupertino Curriculum Standards
              </span>
            </div>
          </div>

          <div className="ea-hero-panel" aria-label="Ecrio Academy SDK Curriculum Preview">
            <div className="ea-panel-header">
              <div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>INTERACTIVE CURRICULUM</div>
                <strong style={{ fontSize: '1.04rem', color: '#f8fafc' }}>
                  Ecrio iota™ Developer Pathways
                </strong>
              </div>
              <span className="ea-live-dot">Lab Sandbox Live</span>
            </div>

            <div className="ea-sdk-stack">
              {sdkPreview.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="ea-sdk-item"
                    onClick={() => onSelectTrack(item.id)}
                    style={{ textAlign: 'left', width: '100%' }}
                  >
                    <div className="ea-sdk-item-left">
                      <span className="ea-sdk-icon">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h4>{item.name}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                    <span className="ea-sdk-chip">{item.chip}</span>
                  </button>
                );
              })}
            </div>

            <div className="ea-panel-footer">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Radio size={16} color="#ff6b5b" />
                Includes 3GPP IMS, VoLTE/VoNR &amp; MCPTT server labs
              </span>
              <a href="#labs" style={{ color: '#ff6b5b', fontWeight: 600, whiteSpace: 'nowrap' }}>
                View Labs →
              </a>
            </div>
          </div>
        </div>

        <div className="ea-partner-strip">
          <div className="ea-partner-label">
            Curriculum Built Around Ecrio&apos;s Hardware &amp; Standards Ecosystem
          </div>
          <div className="ea-partner-grid">
            {ECOSYSTEM_PARTNERS.map((partner) => (
              <div key={partner.name} className="ea-partner-pill">
                <strong>{partner.name}</strong>
                <span>{partner.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
