import { ArrowRight, Award, BookOpen, Compass, Layers } from 'lucide-react';
import { ACADEMY_STATS, PATHWAYS, TRACKS } from '../data/academyData';

const CURRICULUM_HUB_CARDS = [
  {
    route: '/pathways',
    badge: '18 Pathways • P01–P18',
    title: 'Interactive Pathway Sequencer',
    desc: 'View prerequisite-aware course sequences from Foundation through Enrichment to Specialisation and Pathway Capstone.',
    cta: 'Explore Pathways',
    icon: Compass,
  },
  {
    route: '/courses',
    badge: '41 Courses • 131 Modules',
    title: 'Modular Course Catalog',
    desc: 'Browse and filter every F01–F09, E01–E13, and S01–S19 course with ordered modules, deliverables, and pathway links.',
    cta: 'Browse Catalog',
    icon: BookOpen,
  },
  {
    route: '/capstones',
    badge: '18 Capstone Systems',
    title: 'Pathway Capstones',
    desc: 'Inspect the end-to-end engineering capstones across all 6 tracks, from predictive maintenance to autonomous robotics.',
    cta: 'View Capstones',
    icon: Award,
  },
  {
    route: '/segmentation',
    badge: '3 Progression Stages',
    title: 'Segmentation, Delivery & FAQ',
    desc: 'Understand Foundation, Enrichment, and Specialisation levels, enterprise & academic delivery models, and FAQs.',
    cta: 'View Details',
    icon: Layers,
  },
];

export default function StatsAndTracks({ onNavigate }) {
  return (
    <>
      <section className="ea-stats-section" aria-label="Curriculum Metrics">
        <div className="ea-container ea-stats-grid">
          {ACADEMY_STATS.map((stat) => (
            <div key={stat.label} className="ea-stat-card">
              <div className="ea-stat-value">{stat.value}</div>
              <div className="ea-stat-label">{stat.label}</div>
              <div className="ea-stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="tracks" className="ea-section">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">6 Engineering Tracks (T01 – T06)</span>
              <h2>Choose a Track to Open Its Pathways &amp; Courses</h2>
              <p>
                Keep exploration simple—select any track card below to open its dedicated page with
                pathways, sequenced courses, and capstones.
              </p>
            </div>
            <button
              type="button"
              className="ea-btn ea-btn-outline-dark"
              onClick={() => onNavigate('/tracks')}
            >
              View All Tracks <ArrowRight size={16} />
            </button>
          </div>

          <div className="ea-tracks-grid-6">
            {TRACKS.map((track) => {
              const pathwaysInTrack = PATHWAYS.filter((p) => p.trackId === track.id);
              return (
                <article
                  key={track.id}
                  className="ea-track-card ea-clickable-card"
                  onClick={() => onNavigate(`/tracks/${track.id}`)}
                >
                  <div className="ea-track-top">
                    <span className="ea-track-badge ea-mono">{track.id}</span>
                    <span className="ea-track-sdk">
                      {pathwaysInTrack.length} Pathways • {track.courseCount} Courses
                    </span>
                  </div>
                  <h3>{track.name}</h3>
                  <p className="ea-track-sub" style={{ flex: 1 }}>
                    {track.subtitle}
                  </p>

                  <div className="ea-segment-counts-row">
                    <span className="ea-seg-pill ea-seg-foundation">
                      Foundation: {track.segmentCounts.Foundation}
                    </span>
                    <span className="ea-seg-pill ea-seg-enrichment">
                      Enrichment: {track.segmentCounts.Enrichment}
                    </span>
                    <span className="ea-seg-pill ea-seg-specialisation">
                      Specialisation: {track.segmentCounts.Specialisation}
                    </span>
                  </div>

                  <div className="ea-track-meta">
                    <span className="ea-origin-label">{track.focus}</span>
                    <span className="ea-inline-link-btn ea-inline-link-primary">
                      Open Track <ArrowRight size={15} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ea-section ea-section-light">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Explore Curriculum Sections</span>
              <h2>Dedicated Views for Pathways, Courses, Capstones &amp; FAQ</h2>
              <p>
                Open any section card below to view full interactive details on its own focused
                page.
              </p>
            </div>
          </div>

          <div className="ea-hub-grid">
            {CURRICULUM_HUB_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.route}
                  className="ea-hub-card ea-clickable-card"
                  onClick={() => onNavigate(card.route)}
                >
                  <div className="ea-hub-card-top">
                    <span className="ea-hub-icon">
                      <Icon size={20} />
                    </span>
                    <span className="ea-course-cat">{card.badge}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <span className="ea-inline-link-btn ea-inline-link-primary">
                    {card.cta} <ArrowRight size={15} />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
