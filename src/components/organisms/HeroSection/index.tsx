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
    
    return () => clearInterval(interval);
  }, [isDragging]);

  return (
    <section className="relative h-screen overflow-hidden">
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
        
        {/* Banner Navigation Dots */}
        <div className="absolute bottom-12 left-0 right-0 flex justify-center space-x-3 z-20">
          {bannerData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentBanner === index ? 'bg-blue-500 scale-125' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        {/* Navigation Arrows */}
        <button
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/50 transition-all z-20"
          onClick={prevBanner}
          aria-label="Previous banner"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
        
        <button
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/50 transition-all z-20"
          onClick={nextBanner}
          aria-label="Next banner"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-5/12">
              <motion.div
                key={currentBanner}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-left"
              >
                <span className="inline-block mb-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">Vietnam Tickets</span>
                <Title className="text-white mb-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  {bannerData[currentBanner].title}
                </Title>
                <Paragraph className="text-gray-200 mb-8 text-lg">
                  {bannerData[currentBanner].subtitle}
                </Paragraph>
                
                <div className="flex flex-wrap gap-6 mb-10">
                  <motion.div 
                    className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-blue-400 text-3xl font-bold mb-1">500+</div>
                    <div className="text-gray-300 text-sm">Điểm đến</div>
                  </motion.div>
                  
                  <motion.div 
                    className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-blue-400 text-3xl font-bold mb-1">150K+</div>
                    <div className="text-gray-300 text-sm">Khách hàng</div>
                  </motion.div>
                  
                  <motion.div 
                    className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-blue-400 text-3xl font-bold mb-1">24/7</div>
                    <div className="text-gray-300 text-sm">Hỗ trợ</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-6/12">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 shadow-lg"
              >
                <SearchForm />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
