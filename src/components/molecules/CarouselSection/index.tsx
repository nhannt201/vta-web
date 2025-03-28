"use client";
import React, { useRef, ReactNode, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import CarouselNavigation from '../CarouselNavigation';
import { SectionProps } from '@/types/components';
import { DecorativeBackground } from './DecorativeElements';

// Extend generic type T to include an optional id property
interface ItemWithOptionalId {
  id?: string | number;
  [key: string]: unknown;
}

interface CarouselSectionProps<T extends ItemWithOptionalId> extends SectionProps {
  viewAllLink: string;
  viewAllText: string;
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  animatedIcon?: ReactNode;
  backgroundStyle?: string;
  decorativeStyle?: "mixed" | "dots" | "circles" | "promo" | "luxury" | "travel" | "location"; // Added "location"
  hideTitle?: boolean; // New prop to hide title section
}

const CarouselSection = <T extends ItemWithOptionalId>({
  id,
  title,
  subtitle,
  description,
  viewAllLink,
  viewAllText = "View All",
  items,
  renderItem,
  animatedIcon,
  backgroundStyle = "bg-gradient-to-br from-white to-blue-50",
  decorativeStyle = 'mixed',
  hideTitle = false // Default to showing title
}: CarouselSectionProps<T>) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const scrollLeft = () => {
    if (carouselRef.current) {
      let scrollDistance = -340;
      if (window.innerWidth < 640) scrollDistance = -270;
      if (window.innerWidth < 400) scrollDistance = -230;
      carouselRef.current.scrollBy({ left: scrollDistance, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      let scrollDistance = 340;
      if (window.innerWidth < 640) scrollDistance = 270;
      if (window.innerWidth < 400) scrollDistance = 230;
      carouselRef.current.scrollBy({ left: scrollDistance, behavior: 'smooth' });
    }
  };

  // Wrap updateActiveIndex in useCallback
  const updateActiveIndex = useCallback(() => {
    if (!carouselRef.current) return;
    
    const carousel = carouselRef.current;
    const scrollPosition = carousel.scrollLeft;
    const containerWidth = carousel.clientWidth;
    const scrollWidth = carousel.scrollWidth;
    
    // Check if we're at the end of the carousel (with a small buffer for rounding errors)
    if (scrollPosition + containerWidth >= scrollWidth - 20) {
      // If at the end, activate the last indicator
      setActiveIndex(Math.min(5, items.length) - 1);
      return;
    }
    
    // Calculate active index based on scroll position
    const itemWidth = carousel.scrollWidth / items.length;
    const index = Math.round(scrollPosition / itemWidth);
    
    setActiveIndex(Math.min(index, items.length - 1));
  }, [items.length]); // Add items.length as dependency

  // Add scroll event listener with proper dependency
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', updateActiveIndex);
      return () => carousel.removeEventListener('scroll', updateActiveIndex);
    }
  }, [updateActiveIndex]); // Add updateActiveIndex to dependency array
  
  return (
    <section id={id} className={`py-8 xs:py-10 sm:py-16 relative overflow-hidden ${backgroundStyle}`}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0">
        <DecorativeBackground style={decorativeStyle} />
      </div>
      
      {/* Main content */}
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        {/* Section header - only shown if hideTitle is false */}
        {!hideTitle && (
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8 mb-4 sm:mb-6 lg:mb-10">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
              {/* Animated icon for desktop */}
              {animatedIcon && (
                <div className="hidden lg:block">
                  {animatedIcon}
                </div>
              )}
              
              <motion.div 
                className="text-center lg:text-left"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <Subtitle className="text-blue-600 font-medium tracking-wide mb-1 sm:mb-2 text-sm sm:text-base">
                  {subtitle}
                </Subtitle>
                <Title 
                  variant="h2" 
                  className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2"
                >
                  {title}
                </Title>
                <Paragraph className="text-gray-600 text-xs xs:text-sm sm:text-base max-w-lg">
                  {description}
                </Paragraph>
              </motion.div>
              
              {/* Animated icon for mobile */}
              {animatedIcon && (
                <div className="block lg:hidden w-16 h-16 mb-2">
                  {animatedIcon}
                </div>
              )}
            </div>
            
            {/* View All button and navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 xs:gap-3 sm:gap-4"
            >
              <Button 
                variant="outline" 
                href={viewAllLink}
                className="bg-white bg-opacity-80 hover:bg-opacity-100 border-blue-400 text-blue-700 whitespace-nowrap text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3"
              >
                {viewAllText}
              </Button>
              
              {/* Navigation buttons */}
              <CarouselNavigation 
                onScrollLeft={scrollLeft}
                onScrollRight={scrollRight}
                className="flex items-center gap-1 xs:gap-1.5 sm:gap-2"
                buttonClassName="bg-white text-blue-600 hover:bg-blue-50 transition-colors p-0"
              />
            </motion.div>
          </div>
        )}
        
        {/* Horizontal scrolling carousel */}
        <div 
          ref={carouselRef}
          className="flex space-x-3 sm:space-x-6 overflow-x-auto pt-3 pb-6 sm:pb-8 -mx-3 sm:-mx-4 px-3 sm:px-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item, index) => (
            <div key={item.id ?? index} className="snap-start">
              {renderItem(item, index)}
            </div>
          ))}
        </div>
        
        {/* Mobile scrolling indicator */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-2 sm:mt-4 md:hidden">
          {items.slice(0, Math.min(5, items.length)).map((_, i) => (
            <div 
              key={i} 
              className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-4 sm:w-6 bg-blue-600' : 'w-2 sm:w-3 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
      
      {/* Add custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}

export default CarouselSection;
