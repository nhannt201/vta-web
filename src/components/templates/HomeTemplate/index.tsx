'use client';
import React, { useEffect } from 'react';
import HeroSection from '../../organisms/HeroSection';
import TrustSection from '../../organisms/TrustSection';
// import PromotionsSection from '../../organisms/PromotionsSection';
import VNDestinationsSection from '../../organisms/VNDestinationsSection';
import GlobalDestinationsSection from '../../organisms/GlobalDestinationsSection';
// import FeaturedStaysSection from '../../organisms/FeaturedStaysSection';
// import ExploreStaysSection from '../../organisms/ExploreStaysSection';
import Testimonials from '../../organisms/Testimonials';
import PartnersSections from '../../organisms/PartnersSections';
import NewsSection from '../../organisms/NewsSection';
import ContactSection from '../../organisms/ContactSection';
import Newsletter from '../../organisms/Newsletter';
import MainLayout from '../../layouts/MainLayout';
import MobileHomeSearchBottomNav from './MobileHomeSearchBottomNav';
import useModalStore from '@/store/useModalStore';
import { NewsHomePageData } from '@/types/news';
import { HomePageSeoConfig } from '@/types/staticPage';
import { MediaFile } from '@/types/media';

interface HomeTemplateProps {
  newsData?: NewsHomePageData;
  contactConfig?: {
    branches?: {
      id: number;
      name: string;
      address: string;
      phone: string;
      email: string;
      hours: string;
      image: string;
      mapUrl: string;
    }[];
    faqItems?: { question: string; answer: string }[];
    messengerUrl?: string;
    supportEmail?: string;
    mainPhone?: string;
  };
  homePageConfig?: HomePageSeoConfig;
  heroImage?: MediaFile | null; // Ảnh nền Hero Section
}

const HomeTemplate: React.FC<HomeTemplateProps> = ({
  newsData,
  contactConfig,
  homePageConfig,
  heroImage
}) => {
  const setButtonsPosition = useModalStore(state => state.setButtonsPosition);

  // Check if we're on mobile view and set button position accordingly
  useEffect(() => {
    const checkIfMobile = () => {
      const isMobile = window.innerWidth < 1024;

      // Set buttons position based on screen size
      setButtonsPosition(isMobile ? 'top' : 'bottom');
    };

    // Check on mount and window resize
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, [setButtonsPosition]);
  return (
    <MainLayout>
      <HeroSection
        title={homePageConfig?.heroTitle}
        description={homePageConfig?.heroDescription}
        backgroundImage={homePageConfig?.heroBackgroundImage || heroImage}
        textOpacity={homePageConfig?.heroTextOpacity}
      />
      <TrustSection
        title={homePageConfig?.trustSectionTitle}
        subtitle={homePageConfig?.trustSectionSubtitle}
        stats={homePageConfig?.trustStats}
      />
      <GlobalDestinationsSection
        content={homePageConfig?.globalDestinationContent}
      />
      {/* <PromotionsSection /> */}
      <VNDestinationsSection
        content={homePageConfig?.vnDestinationContent}
      />
      {/* <FeaturedStaysSection /> */}
      {/* <ExploreStaysSection /> */}
      <Testimonials
        content={homePageConfig?.testimonialsContent}
      />
      <NewsSection newsData={newsData} />
      <Newsletter />
      <ContactSection
        branches={contactConfig?.branches || []}
        faqItems={contactConfig?.faqItems || []}
        messengerUrl={contactConfig?.messengerUrl}
        supportEmail={contactConfig?.supportEmail}
        mainPhone={contactConfig?.mainPhone}
      />
      <PartnersSections />

      {/* Mobile Search Navigation - visible only on mobile */}
      <MobileHomeSearchBottomNav />
    </MainLayout>
  );
};

export default HomeTemplate;
