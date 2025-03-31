import React from 'react';
import HeroSection from '../../organisms/HeroSection';
import TrustSection from '../../organisms/TrustSection';
import PromotionsSection from '../../organisms/PromotionsSection';
import VNDestinationsSection from '../../organisms/VNDestinationsSection';
import GlobalDestinationsSection from '../../organisms/GlobalDestinationsSection';
import FeaturedStaysSection from '../../organisms/FeaturedStaysSection';
import ExploreStaysSection from '../../organisms/ExploreStaysSection';
import Testimonials from '../../organisms/Testimonials';
import PartnersSections from '../../organisms/PartnersSections';
import NewsSection from '../../organisms/NewsSection';
import ContactSection from '../../organisms/ContactSection';
import Newsletter from '../../organisms/Newsletter';
import MainLayout from '../../layouts/MainLayout';

// The HomePage component doesn't accept any props
const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <HeroSection />
      <TrustSection />
      <GlobalDestinationsSection />
      <PromotionsSection />
      <VNDestinationsSection />
      <FeaturedStaysSection />
      <ExploreStaysSection />
      <Testimonials />
      <NewsSection />
      <Newsletter />
      <ContactSection />
      <PartnersSections />
    </MainLayout>
  );
};

export default HomePage;
