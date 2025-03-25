import React from 'react';
import Header from '../../organisms/Header';
import HeroSection from '../../organisms/HeroSection';
import PromotionsSection from '../../organisms/PromotionsSection';
import DestinationsSection from '../../organisms/DestinationsSection';
import FeaturedStaysSection from '../../organisms/FeaturedStaysSection';
import ExploreStaysSection from '../../organisms/ExploreStaysSection';
import SuggestionsSection from '../../organisms/SuggestionsSection';
import AirlinePartnersSection from '../../organisms/AirlinePartnersSection';
import PaymentPartnersSection from '../../organisms/PaymentPartnersSection';
import TravelInspirationSection from '../../organisms/TravelInspirationSection';
import Testimonials from '../../organisms/Testimonials';
import NewsSection from '../../organisms/NewsSection';
import Footer from '../../organisms/Footer';
import BackToTop from '../../atoms/BackToTop';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <AirlinePartnersSection />
      <PromotionsSection />
      <DestinationsSection />
      <SuggestionsSection />
      <FeaturedStaysSection />
      <ExploreStaysSection />
      <TravelInspirationSection />
      <Testimonials />
      <NewsSection />
      <PaymentPartnersSection />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default HomePage;
