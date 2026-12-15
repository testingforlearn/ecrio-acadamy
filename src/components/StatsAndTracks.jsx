import { ArrowRight, Award, BookOpen, ChevronRight, Layers } from 'lucide-react';
import { ACADEMY_STATS, PATHWAYS, TRACKS } from '../data/academyData';

const SEGMENT_CLASS = {
  Foundation: 'ea-seg-foundation',
  Enrichment: 'ea-seg-enrichment',
  Specialisation: 'ea-seg-specialisation',
};

export default function StatsAndTracks({
  explorerTrack,
  explorerPathway,
  onExplorerTrackChange,
  onExplorerPathwayChange,
  onFilterByTrack,
  onFilterByPathway,
  onSelectCourse,
}) {
  const trackPathways = PATHWAYS.filter((p) => p.trackId === explorerTrack);
  const currentPathway =
    trackPathways.find((p) => p.id === explorerPathway) || trackPathways[0] || PATHWAYS[0];

  const groupedBySegment = ['Foundation', 'Enrichment', 'Specialisation'].map((segment) => ({
    segment,
    levelLabel:
      segment === 'Foundation'
        ? 'Foundational Level'
        : segment === 'Enrichment'
          ? 'Intermediate Level'
          : 'Advanced Level',
    items: currentPathway.entries.filter((entry) => entry.segment === segment),
  }));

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
              <h2>Six Domain Tracks Organised for End-to-End Progression</h2>
              <p>
                Each track organises specialised pathways that progress cleanly from shared
                Foundation prerequisites through Enrichment skills to advanced Specialisation
                capstones.
              </p>
            </div>
            <a href="#courses" className="ea-btn ea-btn-outline-dark">
              Browse All 41 Courses <ArrowRight size={16} />
            </a>
          </div>

          <div className="ea-tracks-grid-6">
            {TRACKS.map((track) => {
              const pathwaysInTrack = PATHWAYS.filter((p) => p.trackId === track.id);
              return (
                <article key={track.id} className="ea-track-card">
                  <div className="ea-track-top">
                    <span className="ea-track-badge ea-mono">{track.id}</span>
                    <span className="ea-track-sdk">
                      {pathwaysInTrack.length} Pathways • {track.courseCount} Courses
                    </span>
                  </div>
                  <h3>{track.name}</h3>
                  <p className="ea-track-sub">{track.subtitle}</p>

                  <div className="ea-track-pathways-mini">
                    {pathwaysInTrack.map((pw) => (
                      <button
                        key={pw.id}
                        type="button"
                        className="ea-pathway-chip-btn"
                        onClick={() => {
                          onExplorerTrackChange(track.id);
                          onExplorerPathwayChange(pw.id);
                          const el = document.getElementById('pathways');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <span className="ea-mono">{pw.id}</span>
                        <span>{pw.name}</span>
                      </button>
                    ))}
                  </div>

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
                    <button
                      type="button"
                      className="ea-inline-link-btn"
                      onClick={() => {
                        onExplorerTrackChange(track.id);
                        const el = document.getElementById('pathways');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      View Pathway Map <ChevronRight size={15} />
                    </button>
                    <button
                      type="button"
                      className="ea-inline-link-btn ea-inline-link-primary"
                      onClick={() => onFilterByTrack(track.id)}
                    >
                      Filter Track Courses →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pathways" className="ea-section ea-section-dark">
        <div className="ea-container">
          <div className="ea-section-head">
            <div>
              <span className="ea-section-tag">Interactive Pathway Sequencer</span>
              <h2>Prerequisite-Aware Sequence: Foundation → Enrichment → Specialisation</h2>
              <p>
                Select a Track and Pathway below to inspect its exact ordered course sequence,
                segmentation levels, modules, project deliverables, and final Pathway Capstone.
              </p>
            </div>
            <button
              type="button"
              className="ea-btn ea-btn-primary"
              onClick={() => onFilterByPathway(currentPathway.id)}
            >
              Open {currentPathway.id} in Catalog <ArrowRight size={16} />
            </button>
          </div>

          <div className="ea-explorer-controls">
            <div className="ea-explorer-track-tabs" role="tablist" aria-label="Select Track">
              {TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={explorerTrack === track.id}
                  className={`ea-explorer-tab ${explorerTrack === track.id ? 'active' : ''}`}
                  onClick={() => onExplorerTrackChange(track.id)}
                >
                  <span className="ea-mono">{track.id}</span> {track.name}
                </button>
              ))}
            </div>

            <div className="ea-explorer-pathway-pills" role="tablist" aria-label="Select Pathway">
              {trackPathways.map((pw) => (
                <button
                  key={pw.id}
                  type="button"
                  role="tab"
                  aria-selected={currentPathway.id === pw.id}
                  className={`ea-pathway-select-btn ${currentPathway.id === pw.id ? 'active' : ''}`}
                  onClick={() => onExplorerPathwayChange(pw.id)}
                >
                  <span className="ea-mono">{pw.id}</span>
                  <span>{pw.name}</span>
                  <span className="ea-pw-count">{pw.courseCount} courses</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ea-pathway-banner">
            <div>
              <div className="ea-pathway-banner-meta">
                <span className="ea-mono">{currentPathway.trackId}</span>
                <span>•</span>
                <span>{currentPathway.trackName}</span>
                <span>•</span>
                <span className="ea-mono">{currentPathway.id}</span>
              </div>
              <h3>{currentPathway.name}</h3>
            </div>

            <div className="ea-capstone-box">
              <Award size={18} color="#ff6b5b" />
              <div>
                <span>Pathway Capstone</span>
                <strong>{currentPathway.capstone}</strong>
              </div>
            </div>
          </div>

          <div className="ea-stage-columns">
            {groupedBySegment.map((group) => (
              <div key={group.segment} className="ea-stage-col">
                <div className="ea-stage-col-head">
                  <span className={`ea-seg-pill ${SEGMENT_CLASS[group.segment]}`}>
                    {group.segment}
                  </span>
                  <span className="ea-stage-level-sub">
                    {group.levelLabel} • {group.items.length}{' '}
                    {group.items.length === 1 ? 'Course' : 'Courses'}
                  </span>
                </div>

                <div className="ea-stage-list">
                  {group.items.map((item) => (
                    <button
                      key={`${currentPathway.id}-${item.seq}-${item.courseId}`}
                      type="button"
                      className="ea-seq-card"
                      onClick={() =>
                        onSelectCourse({
                          id: item.courseId,
                          title: item.courseName,
                          segment: item.segment,
                          levelLabel: item.levelLabel,
                          modules: item.modules,
                          project: item.project,
                          origin: item.origin,
                        })
                      }
                    >
                      <div className="ea-seq-card-top">
                        <span className="ea-seq-num">Seq {item.seq}</span>
                        <span className="ea-mono ea-seq-code">{item.courseId}</span>
                      </div>
                      <h4>{item.courseName}</h4>
                      <p>{item.project}</p>
                      <div className="ea-seq-card-foot">
                        <span>
                          <BookOpen size={13} /> {item.modules.length}{' '}
                          {item.modules.length === 1 ? 'Module' : 'Modules'}
                        </span>
                        <span>
                          <Layers size={13} /> Inspect Modules →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
