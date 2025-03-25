"use client";
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import Image from 'next/image';
import Button from '../../atoms/Button';
import Lottie from "lottie-react";
import salesAnimation from "@/app/animations/sales.json";
import { ClockIcon, UserGroupIcon } from '@heroicons/react/24/solid';
import CarouselNavigation from '../../molecules/CarouselNavigation';

// Enhanced mock data with additional info
const promotions = [
  {
    id: 1,
    image: 'https://picsum.photos/800/400?random=10',
    title: 'Khuyến mãi đặc biệt: Hà Nội - Tokyo',
    description: 'Giảm 30% cho chuyến bay khứ hồi từ Hà Nội đến Tokyo.',
    price: '7.990.000đ',
    originalPrice: '11.400.000đ',
    discount: '-30%',
    link: '/promotions/1',
    featured: true,
    duration: "5 ngày 4 đêm",
    guests: "2 người",
    rating: 4.7,
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/400?random=11',
    title: 'Combo tiết kiệm: Đà Nẵng',
    description: 'Trọn gói vé máy bay + khách sạn 4 sao tại Đà Nẵng.',
    price: '5.500.000đ',
    originalPrice: '7.330.000đ',
    discount: '-25%',
    link: '/promotions/2',
    duration: "3 ngày 2 đêm",
    guests: "2 người",
    rating: 4.5,
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/400?random=12',
    title: 'Ưu đãi mùa hè: Phú Quốc',
    description: 'Đặt sớm tiết kiệm đến 35% cho kỳ nghỉ tại Phú Quốc.',
    price: '4.290.000đ',
    originalPrice: '6.600.000đ',
    discount: '-35%',
    link: '/promotions/3',
    duration: "4 ngày 3 đêm",
    guests: "2 người",
    rating: 4.8,
  },
  {
    id: 4,
    image: 'https://picsum.photos/800/400?random=13',
    title: 'Tour Singapore - Malaysia',
    description: 'Khám phá hai quốc gia Đông Nam Á trong một hành trình.',
    price: '9.900.000đ',
    originalPrice: '11.650.000đ',
    discount: '-15%',
    link: '/promotions/4',
    duration: "5 ngày 4 đêm",
    guests: "2 người",
    rating: 4.6,
  },
  {
    id: 5,
    image: 'https://picsum.photos/800/400?random=14',
    title: 'Đà Lạt mộng mơ',
    description: 'Khám phá thành phố ngàn hoa với tour trọn gói.',
    price: '3.890.000đ',
    originalPrice: '5.100.000đ',
    discount: '-24%',
    link: '/promotions/5',
    duration: "3 ngày 2 đêm",
    guests: "2 người",
    rating: 4.7,
  },
];

// Refined decorative elements data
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

interface PromotionCardProps {
  promo: {
    id: number;
    image: string;
    title: string;
    description: string;
    price: string;
    originalPrice: string;
    discount: string;
    link: string;
    featured?: boolean;
    duration: string;
    guests: string;
    rating: number;
  };
  index: number;
}

const PromotionCard = ({ promo, index }: PromotionCardProps) => {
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
        zIndex: 30, // Ensure hovered items are above other items
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2 }
      }}
    >
      {/* Top image section */}
      <div className="relative h-40 sm:h-48">
        <Image 
          src={promo.image} 
          alt={promo.title}
          fill
          className="object-cover"
          sizes="(max-width: 400px) 260px, (max-width: 640px) 300px, (max-width: 768px) 288px, 320px"
          priority={index < 2}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {/* Discount badge */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-red-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg">
          {promo.discount}
        </div>
        
        {/* Featured badge */}
        {promo.featured && (
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-blue-500 text-white px-2 py-0.5 sm:py-1 rounded-md text-xs sm:text-sm font-semibold shadow-lg">
            Nổi bật
          </div>
        )}
        
        {/* Duration and guests info */}
        <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex justify-between text-white text-xs sm:text-sm">
          <div className="flex items-center mr-1">
            <ClockIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{promo.duration}</span>
          </div>
          <div className="flex items-center">
            <UserGroupIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{promo.guests}</span>
          </div>
        </div>
      </div>
      
      {/* Content section */}
      <div className="p-3 sm:p-5 flex flex-col h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)]">
        <h3 className="text-base sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2 overflow-hidden">
          <span className="line-clamp-2">{promo.title}</span>
        </h3>
        <div className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-4 flex-grow overflow-hidden">
          <p className="line-clamp-3">{promo.description}</p>
        </div>
        
        <div className="mt-auto">
          {/* Rating */}
          <div className="flex items-center mb-2 sm:mb-3">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 ${i < Math.floor(promo.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1 text-gray-600 text-xs sm:text-sm">{promo.rating}</span>
          </div>
          
          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div className="overflow-hidden">
              <div className="font-bold text-sm xs:text-lg sm:text-xl text-blue-600 truncate">{promo.price}</div>
              <div className="text-[10px] xs:text-xs text-gray-500 line-through truncate">{promo.originalPrice}</div>
            </div>
            <Button 
              variant="primary" 
              href={promo.link} 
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

const DecorativeElement = ({ size, x, y, delay, color }: DecorativeElementProps) => (
  <motion.div
    className={`absolute rounded-full ${color} opacity-50`}
    style={{ 
      width: size, 
      height: size, 
      left: x, 
      top: y,
      zIndex: 1 // Set a low z-index to ensure it stays behind content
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

const PromotionsSection = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const allPromos = promotions;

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
    <section id="promotions" className="py-8 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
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
            {/* Lottie animation positioned to the right of the title on desktop */}
            <div className="hidden lg:block w-20 h-20 sm:w-24 sm:h-24">
              <Lottie 
                animationData={salesAnimation} 
                loop={true}
              />
            </div>
            
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Subtitle className="text-blue-600 font-medium tracking-wide mb-1 sm:mb-2 text-sm sm:text-base">
                Ưu đãi đặc biệt
              </Subtitle>
              <Title 
                variant="h2" 
                className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2"
              >
                Khuyến mãi đang diễn ra
              </Title>
              <Paragraph className="text-gray-600 text-xs xs:text-sm sm:text-base max-w-lg">
                Săn ngay những ưu đãi tốt nhất để có chuyến đi tiết kiệm với giá không thể tốt hơn.
              </Paragraph>
            </motion.div>
            
            {/* Lottie animation on mobile */}
            <div className="block sm:hidden w-16 h-16 mb-2">
              <Lottie 
                animationData={salesAnimation} 
                loop={true}
              />
            </div>
          </div>
          
          {/* View All button moved to header section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 xs:gap-3 sm:gap-4"
          >
            <Button 
              variant="outline" 
              href="/promotions"
              className="bg-white bg-opacity-80 hover:bg-opacity-100 border-blue-400 text-blue-700 whitespace-nowrap text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3"
            >
              Xem tất cả khuyến mãi
            </Button>
            
            {/* Use the new CarouselNavigation component */}
            <CarouselNavigation 
              onScrollLeft={scrollLeft}
              onScrollRight={scrollRight}
              className="flex items-center gap-1 sm:gap-2"
              buttonClassName="p-1.5 sm:p-2 rounded-full bg-white text-blue-600 hover:bg-blue-50 transition-colors"
            />
          </motion.div>
        </div>
        
        {/* Horizontal scrolling carousel - Ensure each card is fully visible */}
        <div 
          ref={carouselRef}
          className="flex space-x-3 sm:space-x-6 overflow-x-auto pt-3 pb-6 sm:pb-8 -mx-3 sm:-mx-4 px-3 sm:px-4 scrollbar-hide snap-x snap-mandatory relative z-20"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {allPromos.map((promo, index) => (
            <div key={promo.id} className="snap-start">
              <PromotionCard promo={promo} index={index} />
            </div>
          ))}
        </div>
        
        {/* Mobile scrolling indicator */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-2 sm:mt-4 md:hidden">
          {allPromos.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 sm:h-1.5 rounded-full ${i === 0 ? 'w-4 sm:w-6 bg-blue-600' : 'w-2 sm:w-3 bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
      
      {/* Background decorative shapes with lower z-index */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-blue-100 opacity-30 -z-5" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo-100 opacity-30 -z-5" />
      <div className="absolute top-1/2 -left-12 w-32 h-32 rounded-full bg-purple-100 opacity-20 -z-5" />
      
      {/* Add custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default PromotionsSection;
