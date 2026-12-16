import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import StatsAndTracks from '../components/StatsAndTracks';
import CourseCatalog from '../components/CourseCatalog';
import TrackDetailPage from '../components/TrackDetailPage';
import PathwayDetailPage from '../components/PathwayDetailPage';
import CourseDetailPage from '../components/CourseDetailPage';
import { CapstonesPage, SegmentationPage } from '../components/LabsAndAudience';
import CommunityAndFooter from '../components/CommunityAndFooter';

function parseHashRoute() {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (!hash || hash === '#' || !hash.startsWith('#/')) return '/';
  return hash.slice(1);
}

/**
 * Drop-in Ecrio Academy page component with multi-page hash routing.
 * Mount directly inside ecrio.com router at `/academy` or serve standalone.
 */
export default function EcrioAcademyPage({ showChrome = true }) {
  const [route, setRoute] = useState(parseHashRoute);
  const [activeTrack, setActiveTrack] = useState('All');
  const [activePathway, setActivePathway] = useState('All');
  const [activeSegment, setActiveSegment] = useState('All');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute) => {
    const normalized = nextRoute.startsWith('/') ? nextRoute : `/${nextRoute}`;
    if (typeof window !== 'undefined') {
      window.location.hash = `#${normalized}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(normalized);
  };

  const handleSelectSegment = (segment) => {
    setActiveTrack('All');
    setActivePathway('All');
    setActiveSegment(segment);
    navigate('/courses');
  };

  const scrollToEnroll = () => {
    const el = document.getElementById('enroll');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderPage = () => {
    if (route === '/tracks') {
      return <TrackDetailPage onNavigate={navigate} />;
    }
    if (route.startsWith('/tracks/')) {
      const trackId = route.replace('/tracks/', '').trim();
      return <TrackDetailPage trackId={trackId} onNavigate={navigate} />;
    }
    if (route === '/pathways') {
      return <PathwayDetailPage onNavigate={navigate} />;
    }
    if (route.startsWith('/pathways/')) {
      const pathwayId = route.replace('/pathways/', '').trim();
      return <PathwayDetailPage pathwayId={pathwayId} onNavigate={navigate} />;
    }
    if (route === '/courses') {
      return (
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
          onNavigate={navigate}
        />
      );
    }
    if (route.startsWith('/courses/')) {
      const courseId = route.replace('/courses/', '').trim();
      return <CourseDetailPage courseId={courseId} onNavigate={navigate} />;
    }
    if (route === '/capstones') {
      return <CapstonesPage onNavigate={navigate} />;
    }
    if (route === '/segmentation') {
      return (
        <SegmentationPage
          onNavigate={navigate}
          onSelectSegment={handleSelectSegment}
          onOpenEnroll={scrollToEnroll}
        />
      );
    }

    // Default: Simple, card-driven Home Page
    return (
      <>
        <HeroSection
          onNavigate={navigate}
          onSelectSegment={handleSelectSegment}
          onOpenEnroll={scrollToEnroll}
        />
        <StatsAndTracks onNavigate={navigate} />
      </>
    );
  };

  return (
    <div className="ecrio-academy-root">
      {showChrome && (
        <Navbar currentPath={route} onNavigate={navigate} onOpenEnroll={scrollToEnroll} />
      )}
      <main>{renderPage()}</main>
      <CommunityAndFooter
        showFooter={showChrome}
        onNavigate={navigate}
        onSelectSegment={handleSelectSegment}
      />
    </div>
  );
}
