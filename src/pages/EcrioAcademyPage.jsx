import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import StatsAndTracks from '../components/StatsAndTracks';
import CourseCatalog from '../components/CourseCatalog';
import LabsAndAudience from '../components/LabsAndAudience';
import CommunityAndFooter from '../components/CommunityAndFooter';
import CourseModal from '../components/CourseModal';
import { PATHWAYS } from '../data/academyData';

/**
 * Drop-in Ecrio Academy page component.
 * Mount directly inside ecrio.com router at `/academy` or serve standalone.
 */
export default function EcrioAcademyPage({ showChrome = true }) {
  const [activeTrack, setActiveTrack] = useState('All');
  const [activePathway, setActivePathway] = useState('All');
  const [activeSegment, setActiveSegment] = useState('All');
  const [explorerTrack, setExplorerTrack] = useState('T01');
  const [explorerPathway, setExplorerPathway] = useState('P01');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleSelectTrackForCourses = (trackId) => {
    setActiveTrack(trackId);
    setActivePathway('All');
    const el = document.getElementById('courses');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreTrackPathways = (trackId) => {
    setExplorerTrack(trackId);
    const firstPathway = PATHWAYS.find((p) => p.trackId === trackId);
    if (firstPathway) {
      setExplorerPathway(firstPathway.id);
    }
    const el = document.getElementById('pathways');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFilterByPathway = (pathwayId) => {
    const pathway = PATHWAYS.find((p) => p.id === pathwayId);
    if (pathway) {
      setActiveTrack(pathway.trackId);
      setActivePathway(pathway.id);
    }
    const el = document.getElementById('courses');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToEnroll = () => {
    const el = document.getElementById('enroll');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="ecrio-academy-root">
      {showChrome && <Navbar onOpenEnroll={scrollToEnroll} />}
      <main>
        <HeroSection
          onSelectTrack={handleExploreTrackPathways}
          onSelectSegment={(segment) => {
            setActiveTrack('All');
            setActivePathway('All');
            setActiveSegment(segment);
            const el = document.getElementById('courses');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenEnroll={scrollToEnroll}
        />
        <StatsAndTracks
          explorerTrack={explorerTrack}
          explorerPathway={explorerPathway}
          onExplorerTrackChange={(trackId) => {
            setExplorerTrack(trackId);
            const firstPathway = PATHWAYS.find((p) => p.trackId === trackId);
            if (firstPathway) setExplorerPathway(firstPathway.id);
          }}
          onExplorerPathwayChange={setExplorerPathway}
          onFilterByTrack={handleSelectTrackForCourses}
          onFilterByPathway={handleFilterByPathway}
          onSelectCourse={setSelectedCourse}
        />
        <CourseCatalog
          activeTrack={activeTrack}
          onTrackChange={(trackId) => {
            setActiveTrack(trackId);
            setActivePathway('All');
          }}
          activePathway={activePathway}
          onPathwayChange={setActivePathway}
          activeSegment={activeSegment}
          onSegmentChange={setActiveSegment}
          onSelectCourse={setSelectedCourse}
        />
        <LabsAndAudience
          onSelectPathway={(pathwayId) => {
            const pathway = PATHWAYS.find((p) => p.id === pathwayId);
            if (pathway) {
              setExplorerTrack(pathway.trackId);
              setExplorerPathway(pathway.id);
              const el = document.getElementById('pathways');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          onOpenEnroll={scrollToEnroll}
        />
        <CommunityAndFooter showFooter={showChrome} />
      </main>
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onSelectPathway={(pathwayId) => {
          setSelectedCourse(null);
          handleFilterByPathway(pathwayId);
        }}
      />
    </div>
  );
}
