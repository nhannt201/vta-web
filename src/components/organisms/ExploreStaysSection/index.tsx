"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BuildingOfficeIcon, BuildingStorefrontIcon } from '@heroicons/react/24/solid';
import CarouselSection from '../../molecules/CarouselSection';
import SectionDivider from '@/components/atoms/SectionDivider';
import { StayTypeData } from '@/types/components';

// Types of accommodations
const stayTypes: StayTypeData[] = [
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

const StayTypeCard = ({ type, index }: { type: StayTypeData, index: number }) => {
  return (
    <motion.div
      className={`flex-shrink-0 w-[260px] xs:w-[300px] sm:w-72 md:w-80 lg:w-[340px] h-[220px] sm:h-64 lg:h-72 rounded-xl overflow-hidden relative shadow-lg`}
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
        sizes="(max-width: 400px) 260px, (max-width: 640px) 300px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 340px"
        priority={index < 2}
      />
      
      {/* Colored gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t ${type.color} transition-opacity duration-300`}></div>
      
      {/* Content */}
      <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end z-10">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 truncate">{type.title}</h3>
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
  return (
    <div className="relative bg-white">
      <CarouselSection
        id="stay-types"
        title="Tìm theo loại hình lưu trú"
        subtitle="Khám phá chỗ ở"
        description="Từ khu nghỉ dưỡng sang trọng đến homestay mang đậm bản sắc văn hóa địa phương, khám phá đa dạng các loại hình lưu trú phù hợp với phong cách của bạn"
        viewAllLink="/hotels/types"
        viewAllText="Xem tất cả loại hình"
        items={stayTypes}
        renderItem={(type, index) => <StayTypeCard type={type} index={index} />}
        animatedIcon={<AnimatedBuildingIcon />}
        backgroundStyle="bg-white"
        decorativeStyle="mixed"
      />
      
      <SectionDivider 
        topColor="white"
        bottomColor="rgba(255, 243, 230, 0.85)" // Light orange background for next section
        type="bubbles" 
        height={80}
      />
    </div>
  );
};

export default ExploreStaysSection;
