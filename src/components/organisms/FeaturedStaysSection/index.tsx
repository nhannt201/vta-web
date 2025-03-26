import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Button from '../../atoms/Button';
import { HomeModernIcon, SparklesIcon } from '@heroicons/react/24/solid';
import CarouselNavigation from '../../molecules/CarouselNavigation';
import { ClockIcon, UserGroupIcon } from '@heroicons/react/24/solid';

// Expanded mock data for featured stays
const featuredStays = [
  {
    id: 'hotel-1',
    name: 'Vinpearl Resort & Spa Ha Long',
    location: 'Hạ Long, Quảng Ninh',
    description: 'Khu nghỉ dưỡng 5 sao nằm trên bán đảo Rều, tầm nhìn tuyệt đẹp ra vịnh Hạ Long với bãi biển riêng.',
    price: '3.500.000₫',
    originalPrice: '4.650.000₫',
    rating: 4.8,
    amenities: ['Hồ bơi', 'Spa', 'Phòng gym', 'Nhà hàng', 'Bar'],
    image: 'https://picsum.photos/800/500?random=50',
    discount: '25%',
    duration: "2 đêm",
    guests: "2 người"
  },
  {
    id: 'hotel-2',
    name: 'InterContinental Danang Sun Peninsula Resort',
    location: 'Đà Nẵng',
    description: 'Khu nghỉ dưỡng sang trọng được thiết kế bởi Bill Bensley, nằm trên Bán đảo Sơn Trà với tầm nhìn ra biển.',
    price: '5.600.000₫',
    originalPrice: '7.000.000₫',
    rating: 4.9,
    amenities: ['Bãi biển riêng', 'Spa', 'Nhà hàng sao Michelin', 'Dịch vụ đưa đón sân bay'],
    image: 'https://picsum.photos/800/500?random=51',
    discount: '20%',
    duration: "3 đêm",
    guests: "2 người",
    featured: true
  },
  {
    id: 'hotel-3',
    name: 'Six Senses Ninh Van Bay',
    location: 'Nha Trang, Khánh Hòa',
    description: 'Biệt thự trên vách đá với hồ bơi riêng, nằm ẩn mình trong vịnh Ninh Vân với phong cảnh tuyệt đẹp.',
    price: '7.200.000₫',
    originalPrice: '8.470.000₫',
    rating: 4.9,
    amenities: ['Hồ bơi riêng', 'Spa', 'Yoga', 'Lặn biển', 'Ẩm thực hữu cơ'],
    image: 'https://picsum.photos/800/500?random=52',
    discount: '15%',
    duration: "2 đêm",
    guests: "2 người"
  },
  {
    id: 'hotel-4',
    name: 'Amanoi Resort',
    location: 'Ninh Thuận',
    description: 'Khu nghỉ dưỡng cao cấp nằm trong Vườn Quốc gia Núi Chúa, với kiến trúc hiện đại hòa quyện cùng thiên nhiên.',
    price: '9.800.000₫',
    originalPrice: '10.890.000₫',
    rating: 4.9,
    amenities: ['Spa', 'Yoga', 'Bãi biển riêng', 'Nhà hàng hữu cơ', 'Câu cá'],
    image: 'https://picsum.photos/800/500?random=53',
    discount: '10%',
    duration: "3 đêm",
    guests: "2 người"
  },
  {
    id: 'hotel-5',
    name: 'JW Marriott Phu Quoc Emerald Bay',
    location: 'Phú Quốc, Kiên Giang',
    description: 'Khu nghỉ dưỡng sang trọng lấy cảm hứng từ trường đại học hư cấu Lamarck, thiết kế bởi Bill Bensley.',
    price: '6.300.000₫',
    originalPrice: '8.080.000₫',
    rating: 4.8,
    amenities: ['Hồ bơi', 'Spa', 'Bãi biển riêng', 'Phòng gym', 'Bar cocktail'],
    image: 'https://picsum.photos/800/500?random=54',
    discount: '22%',
    duration: "2 đêm",
    guests: "2 người",
    featured: true
  }
];

// Decorative elements
const decorativeElements = [
  { id: 1, size: 10, x: '15%', y: '15%', delay: 0, color: 'bg-blue-400' },
  { id: 2, size: 22, x: '85%', y: '20%', delay: 0.5, color: 'bg-indigo-400' },
  { id: 3, size: 16, x: '25%', y: '75%', delay: 0.3, color: 'bg-cyan-400' },
  { id: 4, size: 14, x: '70%', y: '65%', delay: 0.7, color: 'bg-purple-400' },
  { id: 5, size: 28, x: '45%', y: '30%', delay: 0.2, color: 'bg-blue-500' },
  { id: 6, size: 8, x: '60%', y: '35%', delay: 0.9, color: 'bg-indigo-500' },
  { id: 7, size: 18, x: '88%', y: '75%', delay: 0.4, color: 'bg-blue-300' },
  { id: 8, size: 12, x: '10%', y: '55%', delay: 0.6, color: 'bg-purple-300' },
];

interface DecorativeElementProps {
  size: number;
  x: string;
  y: string;
  delay: number;
  color: string;
}

interface FeaturedStayCardProps {
  stay: {
    id: string;
    name: string;
    location: string;
    description: string;
    price: string;
    originalPrice: string;
    rating: number;
    amenities: string[];
    image: string;
    discount?: string;
    featured?: boolean;
    duration: string;
    guests: string;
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
    whileInView={{ scale: 1, opacity: 0.2 }}
    transition={{ 
      duration: 1.5, 
      delay, 
      ease: [0.25, 0.1, 0.25, 1],
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 1
    }}
    viewport={{ once: true }}
  />
);

// Animated vector icon component
const AnimatedLuxuryIcon = () => {
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      {/* Pulsing circle background */}
      <motion.div
        className="absolute w-16 h-16 bg-indigo-100 rounded-full"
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
      
      {/* Sparkles icon with animation */}
      <motion.div
        className="absolute top-1 right-1 z-20"
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, 15, 0],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <SparklesIcon className="h-6 w-6 text-yellow-500" />
      </motion.div>
      
      {/* Hotel icon with bounce */}
      <motion.div
        className="relative z-10"
        animate={{ y: [0, -5, 0] }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <HomeModernIcon className="h-10 w-10 text-blue-600" />
      </motion.div>
    </div>
  );
};

const FeaturedStayCard = ({ stay, index }: FeaturedStayCardProps) => {
  return (
    <motion.div 
      className={`flex-shrink-0 w-[260px] xs:w-[300px] sm:w-72 md:w-80 h-[360px] sm:h-[420px] rounded-xl overflow-hidden shadow-lg bg-white`}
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
      {/* Top image section */}
      <div className="relative h-40 sm:h-48">
        <Image 
          src={stay.image} 
          alt={stay.name}
          fill
          className="object-cover"
          sizes="(max-width: 400px) 260px, (max-width: 640px) 300px, (max-width: 768px) 288px, 320px"
          priority={index < 2}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {/* Discount badge */}
        {stay.discount && (
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-red-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg">
            -{stay.discount}
          </div>
        )}
        
        {/* Featured badge */}
        {stay.featured && (
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-blue-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg">
            Nổi bật
          </div>
        )}
        
        {/* Duration and guests info - removed location from here */}
        <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex justify-between text-white text-xs sm:text-sm">
          <div className="flex items-center mr-1">
            <ClockIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{stay.duration}</span>
          </div>
          <div className="flex items-center">
            <UserGroupIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{stay.guests}</span>
          </div>
        </div>
      </div>
      
      {/* Content section */}
      <div className="p-3 sm:p-5 flex flex-col h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)]">
        <div className="flex-grow overflow-hidden">
          <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1 sm:mb-2 line-clamp-1">
            {stay.name}
          </h3>
          
          <div className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-4">
            <p className="line-clamp-3">{stay.description}</p>
          </div>
        </div>
        
        <div className="mt-auto">
          {/* Rating */}
          <div className="flex items-center mb-2 sm:mb-3">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 ${i < Math.floor(stay.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1 text-gray-600 text-xs sm:text-sm">{stay.rating}</span>
          </div>
          
          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div className="overflow-hidden">
              <div className="font-bold text-sm xs:text-lg sm:text-xl text-blue-600 truncate">{stay.price}</div>
              <div className="text-[10px] xs:text-xs text-gray-500 line-through truncate">{stay.originalPrice}</div>
            </div>
            <Button 
              variant="primary" 
              href={`/hotels/detail?id=${stay.id}`} 
              className="text-xs sm:text-sm px-2 xs:px-3 sm:px-4 py-1.5 sm:py-2 whitespace-nowrap"
            >
              Đặt ngay
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedStaysSection = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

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
  
  return (
    <section className="py-8 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-br from-indigo-50 to-blue-50 relative overflow-hidden">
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
      </div>
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8 mb-4 sm:mb-6 lg:mb-10">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            {/* Animated icon for desktop */}
            <div className="hidden lg:block">
              <AnimatedLuxuryIcon />
            </div>
            
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Subtitle className="text-blue-600 font-medium tracking-wide mb-1 sm:mb-2 text-sm sm:text-base">
                Chỗ ở nổi bật
              </Subtitle>
              <Title 
                variant="h2" 
                className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2"
              >
                Khu nghỉ dưỡng cao cấp
              </Title>
              <Paragraph className="text-gray-600 text-xs xs:text-sm sm:text-base max-w-lg">
                Trải nghiệm dịch vụ 5 sao đẳng cấp thế giới với những khu nghỉ dưỡng sang trọng nhất tại Việt Nam
              </Paragraph>
            </motion.div>
            
            {/* Animated icon for mobile */}
            <div className="block lg:hidden w-16 h-16 mb-2">
              <AnimatedLuxuryIcon />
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
              href="/hotels"
              className="bg-white bg-opacity-80 hover:bg-opacity-100 border-blue-400 text-blue-700 whitespace-nowrap text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3"
            >
              Xem tất cả chỗ ở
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
          {featuredStays.map((stay, index) => (
            <div key={stay.id} className="snap-start">
              <FeaturedStayCard stay={stay} index={index} />
            </div>
          ))}
        </div>
        
        {/* Mobile scrolling indicator */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-2 sm:mt-4 md:hidden">
          {featuredStays.slice(0, 5).map((_, i) => (
            <div 
              key={i} 
              className={`h-1 sm:h-1.5 rounded-full ${i === 0 ? 'w-4 sm:w-6 bg-blue-600' : 'w-2 sm:w-3 bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
      
      {/* Background decorative shapes */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-blue-100 opacity-30 -z-5" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo-100 opacity-30 -z-5" />
      
      {/* Add custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default FeaturedStaysSection;
