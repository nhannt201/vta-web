import React from 'react';
import Header from '../../organisms/Header';
import HeroSection from '../../organisms/HeroSection';
import PromotionsSection from '../../organisms/PromotionsSection';
import DestinationsSection from '../../organisms/DestinationsSection';
import FeaturedStaysSection from '../../organisms/FeaturedStaysSection';
import ExploreStaysSection from '../../organisms/ExploreStaysSection';
import AirlinePartnersSection from '../../organisms/AirlinePartnersSection';
import PaymentPartnersSection from '../../organisms/PaymentPartnersSection';
import TravelInspirationSection from '../../organisms/TravelInspirationSection';
import Testimonials from '../../organisms/Testimonials';
import NewsSection from '../../organisms/NewsSection';
import Footer from '../../organisms/Footer';
import BackToTop from '../../atoms/BackToTop';
import SectionDivider from '@/components/atoms/SectionDivider';
import { siteConfig } from '@/config/site';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      
      <div className="bg-white">
        <AirlinePartnersSection />
      </div>
      
      {/* Section 1: Promotions - Light Orange Background */}
      <SectionDivider 
        topColor="white" 
        bottomColor={siteConfig.colors.secondary[50]} 
        type="wave" 
      />
      <div style={{ backgroundColor: siteConfig.colors.secondary[50] }}>
        <PromotionsSection />
      </div>
      
      {/* Section 2: Destinations - Light Blue Background */}
      <SectionDivider 
        topColor={siteConfig.colors.secondary[50]} 
        bottomColor={siteConfig.colors.primary[50]} 
        type="triangle" 
      />
      <div style={{ backgroundColor: siteConfig.colors.primary[50] }}>
        <DestinationsSection />
      </div>
      
      {/* Section 3: Featured Stays - Medium Blue Background */}
      <SectionDivider 
        topColor={siteConfig.colors.primary[50]} 
        bottomColor={siteConfig.colors.primary[100]} 
        type="zigzag" 
      />
      <div style={{ backgroundColor: siteConfig.colors.primary[100] }}>
        <FeaturedStaysSection />
      </div>
      
      {/* Section 4: Explore Stays - Darker Blue Background */}
      <SectionDivider 
        topColor={siteConfig.colors.primary[100]} 
        bottomColor={siteConfig.colors.primary[200]} 
        type="curve" 
      />
      <div style={{ backgroundColor: siteConfig.colors.primary[200] }}>
        <ExploreStaysSection />
      </div>
      
      {/* Section 5: Travel Inspiration - Medium Blue Background */}
      <SectionDivider 
        topColor={siteConfig.colors.primary[200]} 
        bottomColor={siteConfig.colors.primary[100]} 
        type="wave" 
        reversed 
      />
      <div style={{ backgroundColor: siteConfig.colors.primary[100] }}>
        <TravelInspirationSection />
      </div>
      
      {/* Section 6: Testimonials */}
      <SectionDivider 
        topColor={siteConfig.colors.primary[100]} 
        bottomColor="white" 
        type="dots" 
      />
      <div className="bg-white">
        <Testimonials />
      </div>
      
      {/* Section 7: News - Light Blue Background */}
      <SectionDivider 
        topColor="white" 
        bottomColor={siteConfig.colors.primary[50]} 
        type="curve" 
      />
      <div style={{ backgroundColor: siteConfig.colors.primary[50] }}>
        <NewsSection />
      </div>
      
      {/* Section 8: Payment Partners - White Background */}
      <SectionDivider 
        topColor={siteConfig.colors.primary[50]} 
        bottomColor="white" 
        type="zigzag" 
      />
      <div className="bg-white">
        <PaymentPartnersSection />
      </div>
      
      <Footer />
      <BackToTop />
    </div>
  );
};

export default HomePage;
