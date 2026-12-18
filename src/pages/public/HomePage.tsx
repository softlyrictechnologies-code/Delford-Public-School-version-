import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AboutIntroSection } from '../../components/AboutIntroSection';
import { AdmissionsSection } from '../../components/AdmissionsSection';
import { DpsExperienceSection } from '../../components/DpsExperienceSection';
import { DynamicHomepageFeeds } from '../../components/DynamicHomepageFeeds';
import { FourDimensionsSection } from '../../components/FourDimensionsSection';
import { HeroSection } from '../../components/HeroSection';
import { LearningLifeSection } from '../../components/LearningLifeSection';
import { OurApproachSection } from '../../components/OurApproachSection';
import { OurPromiseSection } from '../../components/OurPromiseSection';
import { StageDetailModal } from '../../components/StageDetailModal';
import type { EducationStage } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';
import {
  fetchHomepageFeeds,
  type HomepageDynamicFeeds,
} from '../../services/contentFeedService';

export function HomePage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [selectedStage, setSelectedStage] = useState<EducationStage | null>(null);
  const [feedsLoading, setFeedsLoading] = useState(true);
  const [feeds, setFeeds] = useState<HomepageDynamicFeeds>({
    events: [],
    achievements: [],
    albums: [],
  });

  usePageSeo({
    title: 'DELFORD Public School, Pattukkottai – Together, We Inspire Role Models!',
    description:
      'DELFORD Public School in Pattukkottai, Tamil Nadu nurtures learners from Pre-KG to Class 12 with strong foundations, curiosity, creativity, and values.',
    path: '/',
  });

  useEffect(() => {
    let active = true;
    fetchHomepageFeeds()
      .then((result) => {
        if (active) setFeeds(result);
      })
      .finally(() => {
        if (active) setFeedsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <HeroSection onOpenEnquiry={() => openEnquiry()} />
      <AboutIntroSection />
      <OurPromiseSection />
      <DpsExperienceSection onSelectStage={setSelectedStage} />
      <FourDimensionsSection />
      <OurApproachSection />
      <LearningLifeSection />
      <DynamicHomepageFeeds
        loading={feedsLoading}
        events={feeds.events}
        achievements={feeds.achievements}
        albums={feeds.albums}
      />
      <AdmissionsSection onOpenEnquiry={() => openEnquiry()} />

      <StageDetailModal
        stage={selectedStage}
        onClose={() => setSelectedStage(null)}
        onEnquireForStage={(defaultClass) => openEnquiry(defaultClass)}
      />
    </>
  );
}
