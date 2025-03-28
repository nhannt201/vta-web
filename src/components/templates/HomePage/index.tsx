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
import BackToTop from '../../atoms/BackToTop';
import Newsletter from '../../organisms/Newsletter';

const HomePage = () => {
  return (
    <div className="min-h-screen">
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
      <BackToTop />
    </div>
  );
};

export default HomePage;
