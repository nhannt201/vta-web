"use client";
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import { MapPinIcon, GlobeAsiaAustraliaIcon } from '@heroicons/react/24/solid';
import CarouselNavigation from '../../molecules/CarouselNavigation';

// Enhanced mock data for destinations
const destinations = [
  {
    id: 1,
    image: 'https://picsum.photos/800/600?random=20',
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    description: 'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới, nổi tiếng với hàng nghìn hòn đảo đá vôi và vùng biển xanh trong.',
    rating: 4.8,
    activities: ['Thăm động', 'Chèo thuyền', 'Lặn biển'],
    featured: true,
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/600?random=21',
    title: 'Hội An',
    location: 'Quảng Nam, Việt Nam',
    description: 'Thành phố cổ Hội An là điểm đến được UNESCO công nhận với kiến trúc độc đáo và không khí yên bình đầy mê hoặc.',
    rating: 4.9,
    activities: ['Phố cổ', 'Đèn lồng', 'Ẩm thực'],
    featured: true,
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/600?random=22',
    title: 'Phú Quốc',
    location: 'Kiên Giang, Việt Nam',
    description: 'Hòn đảo thiên đường với bãi biển cát trắng, nước biển trong xanh và ẩm thực hải sản phong phú.',
    rating: 4.7,
    activities: ['Tắm biển', 'Lặn ngắm san hô', 'Tour đảo'],
  },
  {
    id: 4,
    image: 'https://picsum.photos/800/600?random=23',
    title: 'Sapa',
    location: 'Lào Cai, Việt Nam',
    description: 'Thị trấn miền núi nổi tiếng với ruộng bậc thang, bản làng dân tộc thiểu số và cảnh quan hùng vĩ.',
    rating: 4.6,
    activities: ['Trekking', 'Homestay', 'Thăm bản'],
  },
  {
    id: 5,
    image: 'https://picsum.photos/800/600?random=24',
    title: 'Đà Lạt',
    location: 'Lâm Đồng, Việt Nam',
    description: 'Thành phố ngàn hoa với khí hậu mát mẻ quanh năm, đồi thông, hồ nước và kiến trúc Pháp cổ điển.',
    rating: 4.8,
    activities: ['Vườn hoa', 'Chèo thuyền', 'Cắm trại'],
  },
  {
    id: 6,
    image: 'https://picsum.photos/800/600?random=25',
    title: 'Ninh Bình',
    location: 'Ninh Bình, Việt Nam',
    description: 'Được mệnh danh là "Hạ Long trên cạn" với những danh lam thắng cảnh nổi tiếng như Tam Cốc - Bích Động, Tràng An.',
    rating: 4.7,
    activities: ['Đi thuyền', 'Leo núi', 'Khám phá đền'],
  },
];

// Decorative elements data
const decorativeElements = [
  { id: 1, size: 60, x: '5%', y: '15%', delay: 0, color: 'bg-green-200' },
  { id: 2, size: 80, x: '90%', y: '25%', delay: 0.5, color: 'bg-blue-200' },
  { id: 3, size: 40, x: '80%', y: '85%', delay: 0.3, color: 'bg-yellow-200' },
  { id: 4, size: 100, x: '15%', y: '80%', delay: 0.7, color: 'bg-indigo-200' },
];

// Add floating dots pattern
const floatingDots = [
  { id: 1, x: '10%', y: '20%', size: 4, delay: 0.2, duration: 3 },
  { id: 2, x: '85%', y: '15%', size: 6, delay: 0.7, duration: 4 },
  { id: 3, x: '70%', y: '75%', size: 5, delay: 0.5, duration: 5 },
  { id: 4, x: '20%', y: '65%', size: 3, delay: 1.1, duration: 3.5 },
  { id: 5, x: '40%', y: '30%', size: 4, delay: 0.9, duration: 4 },
  { id: 6, x: '65%', y: '40%', size: 3, delay: 0.3, duration: 3 },
  { id: 7, x: '15%', y: '45%', size: 5, delay: 0.6, duration: 4.5 },
  { id: 8, x: '75%', y: '22%', size: 4, delay: 1.3, duration: 3.2 },
];

interface DecorativeElementProps {
  size: number;
  x: string;
  y: string;
  delay: number;
  color: string;
}

interface DestinationCardProps {
  destination: {
    id: number;
    image: string;
    title: string;
    location: string;
    description: string;
    rating: number;
    activities: string[];
    featured?: boolean;
  };
  index: number;
}

const DecorativeElement = ({ size, x, y, delay, color }: DecorativeElementProps) => (
  <motion.div
    className={`absolute rounded-full ${color} opacity-50`}
    style={{ 
      width: size, 
      height: size, 
      left: x, 
      top: y,
      zIndex: 1
    }}
    initial={{ scale: 0, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 0.15 }}
    transition={{ 
      duration: 1.5, 
      delay, 
      ease: [0.25, 0.1, 0.25, 1],
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 2
    }}
    viewport={{ once: true }}
  />
);

// Create a floating dots component
const FloatingDot = ({ x, y, size, delay, duration }: { 
  x: string; y: string; size: number; delay: number; duration: number;
}) => (
  <motion.div
    className="absolute rounded-full bg-blue-400"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      opacity: 0.3,
    }}
    animate={{
      y: ['-15px', '15px', '-15px'],
      opacity: [0.2, 0.5, 0.2],
    }}
    transition={{
      y: {
        repeat: Infinity,
        duration,
        ease: "easeInOut",
        delay,
      },
      opacity: {
        repeat: Infinity,
        duration,
        ease: "easeInOut",
        delay,
      }
    }}
  />
);

const DestinationCard = ({ destination, index }: DestinationCardProps) => {
  return (
    <motion.div 
      className="flex-shrink-0 w-[260px] xs:w-[300px] sm:w-72 md:w-80 h-[400px] sm:h-[460px] rounded-xl overflow-hidden shadow-lg bg-white"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ 
        opacity: 1, 
        x: 0,
        transition: { 
          duration: 0.7, 
          delay: index * 0.1,
          ease: [0.25, 0.1, 0.25, 1]
        }
      }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ 
        y: -8,
        zIndex: 30, // Ensure hovered items are above other items
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2 }
      }}
    >
      {/* Top image section */}
      <div className="relative h-40 sm:h-48">
        <Image 
          src={destination.image} 
          alt={destination.title}
          fill
          className="object-cover"
          sizes="(max-width: 400px) 260px, (max-width: 640px) 300px, (max-width: 768px) 288px, 320px"
          priority={index < 2}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {/* Featured badge */}
        {destination.featured && (
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-blue-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg">
            Nổi bật
          </div>
        )}
        
        {/* Location info */}
        <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
          <div className="flex items-center text-white">
            <MapPinIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
            <span className="text-xs sm:text-sm truncate">{destination.location}</span>
          </div>
        </div>
      </div>
      
      {/* Content section with improved spacing */}
      <div className="p-3 sm:p-5 flex flex-col h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)] space-y-4 sm:space-y-5">
        {/* Title area - more space */}
        <h3 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1 min-h-[1.25rem] sm:min-h-[1.5rem]">
          {destination.title}
        </h3>
        
        {/* Description area - more space with explicit margins */}
        <div className="min-h-[2.75rem] sm:min-h-[3rem]">
          <p className="text-xs sm:text-sm text-gray-600 line-clamp-3">{destination.description}</p>
        </div>
        
        {/* Bottom content with better spacing */}
        <div className="mt-auto space-y-3 sm:space-y-4">
          {/* Rating with better spacing */}
          <div className="flex items-center min-h-[1.25rem] sm:min-h-[1.5rem]">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 ${i < Math.floor(destination.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1 text-gray-600 text-xs sm:text-sm">{destination.rating}</span>
          </div>
          
          {/* Activities with increased spacing */}
          <div className="flex flex-wrap gap-1 min-h-[1.5rem] sm:min-h-[1.75rem]">
            {destination.activities.slice(0, 3).map((activity, i) => (
              <span key={i} className="px-1.5 sm:px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] sm:text-xs rounded-full truncate max-w-[80px] sm:max-w-[100px]">
                {activity}
              </span>
            ))}
          </div>
          
          {/* Button with proper spacing */}
          <Button 
            variant="primary" 
            href={`/destinations/${destination.id}`}
            className="w-full text-center justify-center text-xs sm:text-sm py-1.5 sm:py-2"
          >
            Khám phá ngay
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

// Create an animated location icon component
const AnimatedLocationIcon = () => {
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      {/* Pulsing circle background */}
      <motion.div
        className="absolute w-16 h-16 bg-blue-100 rounded-full"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.7, 0.5, 0.7]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Smaller pulsing circle */}
      <motion.div
        className="absolute w-12 h-12 bg-blue-200 rounded-full"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{ 
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.3
        }}
      />
      
      {/* Globe icon with rotation */}
      <motion.div
        className="relative z-10"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <GlobeAsiaAustraliaIcon className="h-10 w-10 text-blue-600" />
      </motion.div>
      
      {/* Bouncing pin */}
      <motion.div
        className="absolute bottom-2 right-2"
        animate={{ y: [0, -5, 0] }}
        transition={{ 
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <MapPinIcon className="h-8 w-8 text-red-500" />
      </motion.div>
    </div>
  );
};

const DestinationsSection = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const scrollLeft = () => {
    if (carouselRef.current) {
      // Adjust scroll distance based on screen size
      let scrollDistance = -340;
      if (window.innerWidth < 640) scrollDistance = -270;
      if (window.innerWidth < 400) scrollDistance = -230;
      carouselRef.current.scrollBy({ left: scrollDistance, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      // Adjust scroll distance based on screen size
      let scrollDistance = 340;
      if (window.innerWidth < 640) scrollDistance = 270;
      if (window.innerWidth < 400) scrollDistance = 230;
      carouselRef.current.scrollBy({ left: scrollDistance, behavior: 'smooth' });
    }
  };
  
  return (
    <section id="destinations" className="py-8 xs:py-10 sm:py-16 relative overflow-hidden bg-gradient-to-br from-white to-blue-50">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {decorativeElements.map((elem) => (
          <DecorativeElement 
            key={elem.id}
            size={elem.size}
            x={elem.x}
            y={elem.y}
            delay={elem.delay}
            color={elem.color}
          />
        ))}
        
        {/* Add floating dots for additional motion */}
        {floatingDots.map((dot) => (
          <FloatingDot
            key={dot.id}
            x={dot.x}
            y={dot.y}
            size={dot.size}
            delay={dot.delay}
            duration={dot.duration}
          />
        ))}
        
        {/* Add animated vector patterns */}
        <motion.div 
          className="absolute top-[25%] right-[10%] w-40 h-40 border-4 border-dashed border-blue-200 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div 
          className="absolute bottom-[20%] left-[8%] w-24 h-24 border-2 border-green-200"
          animate={{ rotate: -360, opacity: [0.2, 0.5, 0.2] }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }
          }}
        />
      </div>
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8 mb-4 sm:mb-6 lg:mb-10">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            {/* Animated location icon for desktop */}
            <div className="hidden lg:block">
              <AnimatedLocationIcon />
            </div>
            
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Subtitle className="text-blue-600 font-medium tracking-wide mb-1 sm:mb-2 text-sm sm:text-base">
                Điểm đến nổi bật
              </Subtitle>
              <Title 
                variant="h2" 
                className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2"
              >
                Khám phá Việt Nam
              </Title>
              <Paragraph className="text-gray-600 text-xs xs:text-sm sm:text-base max-w-lg">
                Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc. 
                Hãy khám phá những điểm đến tuyệt vời nhất tại đây.
              </Paragraph>
            </motion.div>
            
            {/* Animated location icon for mobile */}
            <div className="block sm:hidden w-16 h-16 mb-2">
              <AnimatedLocationIcon />
            </div>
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
              href="/destinations"
              className="bg-white bg-opacity-80 hover:bg-opacity-100 border-blue-400 text-blue-700 whitespace-nowrap text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3"
            >
              Xem tất cả điểm đến
            </Button>
            
            {/* Updated navigation buttons */}
            <CarouselNavigation 
              onScrollLeft={scrollLeft}
              onScrollRight={scrollRight}
              className="flex items-center gap-1 xs:gap-1.5 sm:gap-2"
              buttonClassName="bg-white text-blue-600 hover:bg-blue-50 transition-colors p-0"
            />
          </motion.div>
        </div>
        
        {/* Horizontal scrolling carousel - Ensure each card is fully visible */}
        <div 
          ref={carouselRef}
          className="flex space-x-3 sm:space-x-6 overflow-x-auto pt-3 pb-6 sm:pb-8 -mx-3 sm:-mx-4 px-3 sm:px-4 scrollbar-hide snap-x snap-mandatory relative z-20"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {destinations.map((destination, index) => (
            <div key={destination.id} className="snap-start">
              <DestinationCard destination={destination} index={index} />
            </div>
          ))}
        </div>
        
        {/* Mobile scrolling indicator */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-2 sm:mt-4 md:hidden">
          {destinations.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 sm:h-1.5 rounded-full ${i === 0 ? 'w-4 sm:w-6 bg-blue-600' : 'w-2 sm:w-3 bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
      
      {/* Background decorative shapes */}
      <div className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full bg-green-100 opacity-30 -z-10" />
      <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-blue-100 opacity-30 -z-10" />
      
      {/* Add custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default DestinationsSection;
