import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import StatsAndTracks from '../components/StatsAndTracks';
import CourseCatalog from '../components/CourseCatalog';
import LabsAndAudience from '../components/LabsAndAudience';
import CommunityAndFooter from '../components/CommunityAndFooter';
import CourseModal from '../components/CourseModal';

const TRACK_TO_CATEGORY = {
  'iota-e': 'Edge AI (iota-e)',
  'iota-dm': 'Mobile SDK (iota-dm)',
  'iota-dg': 'Smart Glass XR (iota-dg)',
  'comms-5g': '5G & IMS Comms',
};

/**
 * Drop-in Ecrio Academy page component.
 * Mount directly inside ecrio.com router at `/academy` or serve standalone.
 */
export default function EcrioAcademyPage({ showChrome = true }) {
  const [activeCategory, setActiveCategory] = useState('All Programs');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleFilterBySdk = (trackId) => {
    const mapped = TRACK_TO_CATEGORY[trackId] || 'All Programs';
    setActiveCategory(mapped);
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
        <HeroSection onSelectTrack={handleFilterBySdk} onOpenEnroll={scrollToEnroll} />
        <StatsAndTracks onFilterBySdk={handleFilterBySdk} />
        <CourseCatalog
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectCourse={setSelectedCourse}
        />
        <LabsAndAudience onOpenEnroll={scrollToEnroll} />
        <CommunityAndFooter showFooter={showChrome} />
      </main>
      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </div>
  );
}
