import React from 'react';
import { motion } from 'framer-motion';
import { HomeModernIcon, SparklesIcon } from '@heroicons/react/24/solid';
import { ClockIcon, UserGroupIcon } from '@heroicons/react/24/solid';
import Button from '../../atoms/Button';
import CarouselSection from '../../molecules/CarouselSection';
import SectionDivider from '@/components/atoms/SectionDivider';
import {
  BaseCard,
  ContentRow,
  RatingDisplay,
  FeatureBadge,
  DiscountBadge,
  BottomImageBar,
  IconContent
} from '../../molecules/CardTemplates';
import { StayCardData } from '@/types/components';

// Expanded mock data for featured stays
const featuredStays: StayCardData[] = [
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

const FeaturedStayCard = ({ stay, index }: { stay: StayCardData, index: number }) => {
  return (
    <BaseCard
      id={stay.id}
      image={stay.image}
      title={stay.name}
      description={stay.description}
      index={index}
      actionLink=""
      actionText=""
      cardHeight="h-[420px] sm:h-[480px] lg:h-[500px]"
      contentHeight="h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)] lg:h-[calc(100%-13rem)] flex flex-col justify-between"
    >
      {/* Featured badge */}
      {stay.featured && <FeatureBadge />}
      
      {/* Discount badge */}
      {stay.discount && <DiscountBadge text={`-${stay.discount}`} />}
      
      {/* Bottom info bar */}
      <BottomImageBar>
        <IconContent 
          icon={<ClockIcon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />}
          text={stay.duration}
        />
        <IconContent 
          icon={<UserGroupIcon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />}
          text={stay.guests}
        />
      </BottomImageBar>
      
      <ContentRow fixedHeight="min-h-[1.5rem] sm:min-h-[1.75rem]" className="mt-auto mb-2">
        <RatingDisplay rating={stay.rating} />
      </ContentRow>
      
      {/* Price with action button - improved responsive alignment */}
      <ContentRow className="mb-1 mt-auto">
        <div className="flex items-center justify-between w-full">
          <div className="min-w-0 flex-shrink-0 max-w-[60%]">
            <div className="font-bold text-sm xs:text-base sm:text-lg lg:text-xl text-blue-600 truncate">{stay.price}</div>
            {stay.originalPrice && (
              <div className="text-[10px] xs:text-xs sm:text-sm text-gray-500 line-through truncate">{stay.originalPrice}</div>
            )}
          </div>
          
          <Button 
            variant="primary" 
            href={`/hotels/detail?id=${stay.id}`}
            className="text-xs sm:text-sm py-1 px-2 sm:px-3 lg:px-4 whitespace-nowrap flex-shrink-0"
          >
            Đặt ngay
          </Button>
        </div>
      </ContentRow>
    </BaseCard>
  );
};

const FeaturedStaysSection = () => {
  const lightBlue = "rgba(230, 245, 255, 0.85)";
  
  return (
    <div className="relative" style={{ backgroundColor: lightBlue }}>
      <CarouselSection
        id="featured-stays"
        title="Khu nghỉ dưỡng cao cấp"
        subtitle="Chỗ ở nổi bật"
        description="Trải nghiệm dịch vụ 5 sao đẳng cấp thế giới với những khu nghỉ dưỡng sang trọng nhất tại Việt Nam"
        viewAllLink="/hotels"
        viewAllText="Xem tất cả chỗ ở"
        items={featuredStays}
        renderItem={(stay, index) => <FeaturedStayCard stay={stay} index={index} />}
        animatedIcon={<AnimatedLuxuryIcon />}
        backgroundStyle="bg-transparent"
        decorativeStyle="luxury"
      />
      
      <SectionDivider 
        topColor={lightBlue}
        bottomColor="white"
        type="arches" 
        height={70}
      />
    </div>
  );
};

export default FeaturedStaysSection;
