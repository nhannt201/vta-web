'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Title, Paragraph } from '../../atoms/Typography';
import SearchForm from '../../molecules/SearchForm';
import { MediaFile } from '@/types/media';

interface HeroSectionProps {
  title?: string;
  description?: string;
  backgroundImage?: MediaFile | null;
  textOpacity?: number;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title = 'Đặt vé máy bay dễ dàng & nhanh chóng',
  description = 'Tìm và đặt các chuyến bay giá tốt nhất cho chuyến đi của bạn',
  backgroundImage = null,
  textOpacity = 1
}) => {
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isShortScreen, setIsShortScreen] = useState(false);

  // Get header height and set screen size flags
  useEffect(() => {
    const updateDimensions = () => {
      const header = document.querySelector('header');
      const headerHeightValue = header ? header.offsetHeight : 0;
      setHeaderHeight(headerHeightValue);

      setIsShortScreen(window.innerHeight <= 660);
    };

    // Initial call and event listener
    if (typeof window !== 'undefined') {
      // Set a default height initially to prevent layout shift
      setHeaderHeight(80); // Use an approximate default header height

      // Use requestAnimationFrame to wait for next paint before measuring
      requestAnimationFrame(() => {
        updateDimensions();
      });

      window.addEventListener('resize', updateDimensions);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', updateDimensions);
      }
    };
  }, []);

  // Update the section style approach to minimize layout shifts
  const getSectionStyle = () => {
    // Use CSS custom property to avoid layout shifts
    return {
      height: headerHeight > 0 ? `calc(100vh - ${headerHeight}px)` : '100vh',
      transition: 'height 0.2s ease-out', // Add smooth transition to reduce visible jumps
    };
  };

  // Adjust text sizes for short screens
  const getTextSizeClasses = () => {
    if (isShortScreen) {
      return {
        title: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
        paragraph: 'text-xs sm:text-sm lg:text-base',
        statsText: 'text-lg sm:text-xl',
        statsSubtext: 'text-xs',
      };
    }

    return {
      title: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl',
      paragraph: 'text-sm sm:text-base lg:text-lg',
      statsText: 'text-xl sm:text-2xl lg:text-3xl',
      statsSubtext: 'text-xs sm:text-sm',
    };
  };
  const textSizes = getTextSizeClasses();
  return (
    <section
      className="relative overflow-hidden"
      style={getSectionStyle()}
    >
      {/* Background image - fixed positioning independent of section height */}
      <div className="fixed inset-0 w-screen h-screen z-[-1]">
        <Image
          src={backgroundImage?.url || "/images/herosection/bg-sky.jpg"}
          alt={backgroundImage?.alternativeText || "Sky background"}
          fill
          priority
          className="object-cover"
        />
        {/* Dark overlay for better readability */}
        {/* <div className="absolute inset-0 bg-blue-900/10"></div> */}
      </div>

      {/* Subtle accent elements that work with the image */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div className="absolute top-24 -left-24 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>

      {/* Content */}
      <div className="relative px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto h-full flex items-center z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 w-full">
          {/* Text content */}
          <div className="lg:w-5/12 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative p-5 lg:p-7 rounded-xl backdrop-blur-sm"
              style={{ opacity: textOpacity }}
            >
              <Title
                className={`text-white mb-4 ${textSizes.title} font-bold leading-tight text-shadow-lg`}
              >
                {title}
              </Title>
              <Paragraph
                className={`text-white mb-6 ${textSizes.paragraph} text-shadow-sm`}
              >
                {description}
              </Paragraph>
            </motion.div>
          </div>

          {/* Search form - always visible on all screen sizes */}
          <div className="lg:w-7/12 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="bg-white/30 shadow-xl p-4 rounded-xl overflow-visible"
            >
              <SearchForm />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
