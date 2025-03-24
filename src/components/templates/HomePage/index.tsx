import React from 'react';
import Header from '../../organisms/Header';
import HeroSection from '../../organisms/HeroSection';
import PromotionsSection from '../../organisms/PromotionsSection';
import DestinationsSection from '../../organisms/DestinationsSection';
import NewsSection from '../../organisms/NewsSection';
import Footer from '../../organisms/Footer';
import Testimonials from '../../organisms/Testimonials';
import Newsletter from '../../organisms/Newsletter';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <PromotionsSection />
      <DestinationsSection />
      <Testimonials />
      <NewsSection />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default HomePage;
