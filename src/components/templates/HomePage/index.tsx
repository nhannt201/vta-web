import React from 'react';
import Header from '../../organisms/Header';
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
import Footer from '../../organisms/Footer';
import Newsletter from '../../organisms/Newsletter';
import FixedActionButtons from '../../atoms/FixedActionButtons';

const HomePage = () => {
  return (
    <div className="min-h-screen relative">
      <Header />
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
      <Footer />
      <FixedActionButtons className="fixed-action-buttons" />
    </div>
  );
};

export default HomePage;
