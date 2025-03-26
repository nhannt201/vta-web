import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import { BuildingOfficeIcon, BuildingStorefrontIcon } from '@heroicons/react/24/solid';
import CarouselNavigation from '../../molecules/CarouselNavigation';
import Button from '../../atoms/Button';

// Types of accommodations
const stayTypes = [
  {
    id: 'resort',
    title: 'Khu nghỉ dưỡng',
    description: 'Trải nghiệm đẳng cấp 5 sao với đầy đủ tiện nghi',
    image: 'https://picsum.photos/800/500?random=60',
    count: 256,
    color: 'from-blue-500/70 to-blue-700/70'
  },
  {
    id: 'villa',
    title: 'Biệt thự',
    description: 'Không gian riêng tư, sang trọng cho gia đình và nhóm bạn',
    image: 'https://picsum.photos/800/500?random=61',
    count: 189,
    color: 'from-green-500/70 to-green-700/70'
  },
  {
    id: 'homestay',
    title: 'Homestay',
    description: 'Trải nghiệm văn hóa địa phương với giá thành hợp lý',
    image: 'https://picsum.photos/800/500?random=62',
    count: 421,
    color: 'from-amber-500/70 to-amber-700/70'
  },
  {
    id: 'hotel',
    title: 'Khách sạn',
    description: 'Tiện nghi đầy đủ tại trung tâm các thành phố lớn',
    image: 'https://picsum.photos/800/500?random=63',
    count: 735,
    color: 'from-indigo-500/70 to-indigo-700/70'
  },
  {
    id: 'apartment',
    title: 'Căn hộ',
    description: 'Không gian sống hiện đại với đầy đủ tiện nghi',
    image: 'https://picsum.photos/800/500?random=64',
    count: 312,
    color: 'from-purple-500/70 to-purple-700/70'
  },
  {
    id: 'bungalow',
    title: 'Bungalow',
    description: 'Nhà gỗ ven biển hoặc bên sườn núi với thiết kế độc đáo',
    image: 'https://picsum.photos/800/500?random=65',
    count: 147,
    color: 'from-teal-500/70 to-teal-700/70'
  },
];

// Decorative elements
const decorativeElements = [
  { id: 1, size: 14, x: '12%', y: '20%', delay: 0.2, color: 'bg-green-300' },
  { id: 2, size: 30, x: '88%', y: '15%', delay: 0.5, color: 'bg-blue-300' },
  { id: 3, size: 20, x: '22%', y: '70%', delay: 0.3, color: 'bg-purple-300' },
  { id: 4, size: 18, x: '75%', y: '75%', delay: 0.6, color: 'bg-teal-300' },
  { id: 5, size: 24, x: '50%', y: '25%', delay: 0.4, color: 'bg-indigo-300' },
  { id: 6, size: 10, x: '65%', y: '60%', delay: 0.1, color: 'bg-pink-300' },
];

// Floating dots pattern
const floatingDots = [
  { id: 1, x: '10%', y: '20%', size: 4, delay: 0.2, duration: 3 },
  { id: 2, x: '85%', y: '15%', size: 6, delay: 0.7, duration: 4 },
  { id: 3, x: '70%', y: '75%', size: 5, delay: 0.5, duration: 5 },
  { id: 4, x: '20%', y: '65%', size: 3, delay: 1.1, duration: 3.5 },
  { id: 5, x: '40%', y: '30%', size: 4, delay: 0.9, duration: 4 },
  { id: 6, x: '65%', y: '40%', size: 3, delay: 0.3, duration: 3 },
];

interface StayTypeCardProps {
  type: {
    id: string;
    title: string;
    description: string;
    image: string;
    count: number;
    color: string;
  };
  index: number;
}

interface DecorativeElementProps {
  size: number;
  x: string;
  y: string;
  delay: number;
  color: string;
}

// Create floating dots component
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

// Animated building icon
const AnimatedBuildingIcon = () => {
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
        className="absolute w-12 h-12 bg-indigo-200 rounded-full"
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
      
      {/* Building icon with animation */}
      <motion.div
        className="relative z-10"
        animate={{ y: [0, -5, 0] }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <BuildingOfficeIcon className="h-10 w-10 text-blue-600" />
      </motion.div>
      
      {/* Storefront icon with animation */}
      <motion.div
        className="absolute bottom-1 right-1 z-20"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 10, 0]
        }}
        transition={{ 
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      >
        <BuildingStorefrontIcon className="h-6 w-6 text-indigo-500" />
      </motion.div>
    </div>
  );
};

const StayTypeCard = ({ type, index }: StayTypeCardProps) => {
  return (
    <motion.div
      className={`flex-shrink-0 w-[260px] xs:w-[300px] sm:w-72 md:w-80 h-[220px] sm:h-64 rounded-xl overflow-hidden relative shadow-lg`}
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
        zIndex: 30,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2 }
      }}
    >
      {/* Background image */}
      <Image 
        src={type.image}
        alt={type.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 400px) 260px, (max-width: 640px) 300px, (max-width: 768px) 288px, 320px"
        priority={index < 2}
      />
      
      {/* Colored gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t ${type.color} transition-opacity duration-300`}></div>
      
      {/* Content */}
      <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end z-10">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-1 truncate">{type.title}</h3>
        <p className="text-white text-xs sm:text-sm opacity-90 mb-2 line-clamp-2">{type.description}</p>
        <div className="flex justify-between items-center">
          <p className="text-white text-xs sm:text-sm">{type.count} chỗ ở</p>
          <Link 
            href={`/hotels/types/${type.id}`} 
            className="text-white text-xs sm:text-sm font-medium hover:underline inline-flex items-center"
          >
            Khám phá
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
      
      {/* Hover effect overlay */}
      <motion.div 
        className="absolute inset-0 bg-black/10 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const ExploreStaysSection = () => {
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
    <section className="py-8 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Decorative elements layer */}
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
          className="absolute top-[35%] right-[15%] w-32 h-32 border-4 border-dashed border-blue-200 rounded-full opacity-40"
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div 
          className="absolute bottom-[30%] left-[12%] w-20 h-20 border-2 border-indigo-200 opacity-40"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8 mb-4 sm:mb-6 lg:mb-10">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            {/* Animated building icon for desktop */}
            <div className="hidden lg:block">
              <AnimatedBuildingIcon />
            </div>
            
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Subtitle className="text-blue-600 font-medium tracking-wide mb-1 sm:mb-2 text-sm sm:text-base">
                Khám phá chỗ ở
              </Subtitle>
              <Title 
                variant="h2" 
                className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2"
              >
                Tìm theo loại hình lưu trú
              </Title>
              <Paragraph className="text-gray-600 text-xs xs:text-sm sm:text-base max-w-lg">
                Từ khu nghỉ dưỡng sang trọng đến homestay mang đậm bản sắc văn hóa địa phương, 
                khám phá đa dạng các loại hình lưu trú phù hợp với phong cách của bạn
              </Paragraph>
            </motion.div>
            
            {/* Animated building icon for mobile */}
            <div className="block lg:hidden w-16 h-16 mb-2">
              <AnimatedBuildingIcon />
            </div>
          </div>
          
          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 xs:gap-3 sm:gap-4"
          >
            <Button 
              variant="outline" 
              href="/hotels/types"
              className="bg-white bg-opacity-80 hover:bg-opacity-100 border-blue-400 text-blue-700 whitespace-nowrap text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3"
            >
              Xem tất cả loại hình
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
        
        {/* Horizontal scrolling carousel */}
        <div 
          ref={carouselRef}
          className="flex space-x-3 sm:space-x-6 overflow-x-auto pt-3 pb-6 sm:pb-8 -mx-3 sm:-mx-4 px-3 sm:px-4 scrollbar-hide snap-x snap-mandatory relative z-20"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {stayTypes.map((type, index) => (
            <div key={type.id} className="snap-start">
              <StayTypeCard type={type} index={index} />
            </div>
          ))}
        </div>
        
        {/* Mobile scrolling indicator */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-2 sm:mt-4 md:hidden">
          {stayTypes.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 sm:h-1.5 rounded-full ${i === 0 ? 'w-4 sm:w-6 bg-blue-600' : 'w-2 sm:w-3 bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
      
      {/* Background decorative shapes */}
      <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-blue-100 opacity-30 -z-5" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-100 opacity-30 -z-5" />
      
      {/* Add custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default ExploreStaysSection;
