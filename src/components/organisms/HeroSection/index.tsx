'use client'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Title, Paragraph } from '../../atoms/Typography';
import SearchForm from '../../molecules/SearchForm';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

// Banner data for the carousel with picsum.photos mock images
const bannerData = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/12542838/pexels-photo-12542838.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Khám phá thế giới cùng Vietnam Tickets',
    subtitle: 'Đặt vé máy bay, khách sạn và tour du lịch với giá tốt nhất.'
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/2974614/pexels-photo-2974614.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Điểm đến hấp dẫn đang chờ đón bạn',
    subtitle: 'Những địa điểm du lịch tuyệt vời với mức giá không thể tốt hơn.'
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/1031659/pexels-photo-1031659.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'An toàn và thoải mái trong mọi chuyến đi',
    subtitle: 'Trải nghiệm dịch vụ đẳng cấp hàng đầu Việt Nam.'
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/15480503/pexels-photo-15480503/free-photo-of-anh-sang-thanh-ph-dem-n-c.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Đồng hành cùng 150,000+ khách hàng',
    subtitle: 'Chúng tôi luôn sẵn sàng phục vụ bạn mọi lúc, mọi nơi.'
  }
];

const HeroSection = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isMediumScreen, setIsMediumScreen] = useState(false);
  const bannerContainerRef = useRef<HTMLDivElement>(null);
  
  // Switch to next banner
  const nextBanner = () => {
    setCurrentBanner((prev) => (prev === bannerData.length - 1 ? 0 : prev + 1));
  };
  
  // Switch to previous banner
  const prevBanner = () => {
    setCurrentBanner((prev) => (prev === 0 ? bannerData.length - 1 : prev - 1));
  };
  
  // Mouse drag handlers for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
    setDragOffset(0);
  };
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const offset = e.clientX - dragStartX;
    setDragOffset(offset);
  };
  
  const handleMouseUp = () => {
    if (!isDragging) return;
    
    // If dragged far enough, change slide
    if (dragOffset > 100) {
      prevBanner();
    } else if (dragOffset < -100) {
      nextBanner();
    }
    
    setIsDragging(false);
    setDragOffset(0);
  };
  
  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setDragOffset(0);
    }
  };
  
  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragStartX(e.touches[0].clientX);
    setDragOffset(0);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const offset = e.touches[0].clientX - dragStartX;
    setDragOffset(offset);
  };
  
  const handleTouchEnd = () => {
    if (!isDragging) return;
    
    // If dragged far enough, change slide
    if (dragOffset > 100) {
      prevBanner();
    } else if (dragOffset < -100) {
      nextBanner();
    }
    
    setIsDragging(false);
    setDragOffset(0);
  };
  
  // Auto-advance banners and initialize
  useEffect(() => {
    setIsMounted(true);
    
    const interval = setInterval(() => {
      if (!isDragging) {
        nextBanner();
      }
    }, 7000);
    
    // Get header height and set screen size flags
    const updateDimensions = () => {
      const header = document.querySelector('header');
      const headerHeightValue = header ? header.offsetHeight : 0;
      setHeaderHeight(headerHeightValue);
      
      // Set screen size flags
      setIsSmallScreen(window.innerWidth < 640);
      setIsMediumScreen(window.innerWidth >= 640 && window.innerWidth < 1024);
    };
    
    // Initial call and event listener
    if (typeof window !== 'undefined') {
      updateDimensions();
      window.addEventListener('resize', updateDimensions);
    }
    
    return () => {
      clearInterval(interval);
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', updateDimensions);
      }
    };
  }, [isDragging]);

  // Determine section style based on screen size
  const getSectionStyle = () => {
    if (isSmallScreen || isMediumScreen) {
      return {
        height: `calc(100vh - ${headerHeight}px)`,
        marginTop: `${headerHeight}px`
      };
    }
    return { height: '100vh' };
  };

  return (
    <section className="relative overflow-x-hidden" style={getSectionStyle()}>
      {/* Banner Carousel */}
      <div 
        ref={bannerContainerRef}
        className="relative w-full h-full"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={currentBanner}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              x: isDragging ? dragOffset : 0 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: isDragging ? 0 : 0.7 }}
            className="absolute inset-0 w-full h-full"
          >
            {isMounted && (
              <div className="relative h-full w-full">
                <Image
                  src={bannerData[currentBanner].image}
                  alt={bannerData[currentBanner].title}
                  fill
                  className="object-cover"
                  priority
                  unoptimized // Add this for external images from picsum.photos
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        
        {/* Banner Navigation Dots - Only visible on desktop screens */}
        <div className="absolute bottom-4 sm:bottom-8 md:bottom-12 left-0 right-0 hidden lg:flex justify-center space-x-2 sm:space-x-3 z-20">
          {bannerData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                currentBanner === index ? 'bg-blue-500 scale-125' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        {/* Navigation Arrows - Only visible on desktop */}
        <button
          className="absolute left-2 sm:left-4 md:left-6 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/50 transition-all z-20 hidden lg:block"
          onClick={prevBanner}
          aria-label="Previous banner"
        >
          <ChevronLeftIcon className="h-4 w-4 sm:h-6 sm:w-6" />
        </button>
        
        <button
          className="absolute right-2 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/50 transition-all z-20 hidden lg:block"
          onClick={nextBanner}
          aria-label="Next banner"
        >
          <ChevronRightIcon className="h-4 w-4 sm:h-6 sm:w-6" />
        </button>
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="container mx-auto px-4">
          {isSmallScreen ? (
            // Small screen layout - Hide text, center search form
            <div className="flex justify-center items-center h-full">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full max-w-md bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 shadow-lg relative"
              >
                <SearchForm />
              </motion.div>
            </div>
          ) : (
            // Medium to large screen layout
            <div className={`flex flex-col ${isMediumScreen ? 'gap-6' : 'lg:flex-row items-center gap-12'}`}>
              {/* Text content */}
              <div className={isMediumScreen ? "w-full mb-4" : "lg:w-5/12"}>
                {/* Removed the flying airplane and clouds animation - moved to SearchForm */}
                
                <motion.div
                  key={currentBanner}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-left relative"
                >
                  <span className="inline-block mb-2 sm:mb-4 bg-blue-500 text-white px-2 py-0.5 sm:px-4 sm:py-1 rounded-full text-xs sm:text-sm font-medium">Vietnam Tickets</span>
                  <Title className="text-white mb-2 sm:mb-4 lg:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                    {bannerData[currentBanner].title}
                  </Title>
                  <Paragraph className="text-gray-200 mb-4 sm:mb-6 lg:mb-8 text-sm sm:text-base lg:text-lg">
                    {bannerData[currentBanner].subtitle}
                  </Paragraph>
                  
                  {/* Stats boxes - Hidden on small/medium screens with low height */}
                  <div className={`flex-wrap gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-10 ${
                    isMediumScreen && window.innerHeight < 800 ? 'hidden' : 'flex'
                  }`}>
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 lg:p-4 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-400 text-xl sm:text-2xl lg:text-3xl font-bold mb-0 sm:mb-1">500+</div>
                      <div className="text-gray-300 text-xs sm:text-sm">Điểm đến</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 lg:p-4 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-400 text-xl sm:text-2xl lg:text-3xl font-bold mb-0 sm:mb-1">150K+</div>
                      <div className="text-gray-300 text-xs sm:text-sm">Khách hàng</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 lg:p-4 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-400 text-xl sm:text-2xl lg:text-3xl font-bold mb-0 sm:mb-1">24/7</div>
                      <div className="text-gray-300 text-xs sm:text-sm">Hỗ trợ</div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
              
              {/* Search form */}
              <div className={isMediumScreen ? "w-full" : "lg:w-6/12"}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-sm p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10 shadow-lg relative"
                >
                  <SearchForm />
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Removed Flying Mask Animation from here - moved to SearchForm */}
      
      {/* Banner Navigation Dots - Only visible on desktop screens */}
      <div className="absolute bottom-4 sm:bottom-8 md:bottom-12 left-0 right-0 hidden lg:flex justify-center space-x-2 sm:space-x-3 z-20">
        {bannerData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBanner(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              currentBanner === index ? 'bg-blue-500 scale-125' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Navigation Arrows - Only visible on desktop */}
      <button
        className="absolute left-2 sm:left-4 md:left-6 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/50 transition-all z-20 hidden lg:block"
        onClick={prevBanner}
        aria-label="Previous banner"
      >
        <ChevronLeftIcon className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>
      
      <button
        className="absolute right-2 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/50 transition-all z-20 hidden lg:block"
        onClick={nextBanner}
        aria-label="Next banner"
      >
        <ChevronRightIcon className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>
    </section>
  );
};

export default HeroSection;
