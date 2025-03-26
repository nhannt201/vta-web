"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, GlobeAsiaAustraliaIcon } from '@heroicons/react/24/solid';
import CarouselSection from '../../molecules/CarouselSection';
import Button from '../../atoms/Button';
import SectionDivider from '@/components/atoms/SectionDivider';
import { 
  BaseCard, 
  ContentRow, 
  RatingDisplay, 
  TagsRow, 
  FeatureBadge,
  BottomImageBar,
  IconContent,
} from '../../molecules/CardTemplates';
import { DestinationCardData } from '@/types/components';

// Enhanced mock data for destinations
const destinations: DestinationCardData[] = [
  {
    id: 1,
    image: 'https://picsum.photos/800/600?random=20',
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    description: 'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới, nổi tiếng với hàng nghìn hòn đảo đá vôi và vùng biển xanh trong.',
    rating: 4.8,
    activities: ['Thăm động', 'Chèo thuyền', 'Lặn biển', 'Câu cá', 'Leo núi'],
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

const DestinationCard = ({ destination, index }: { destination: DestinationCardData, index: number }) => {
  return (
    <BaseCard
      id={destination.id}
      image={destination.image}
      title={destination.title}
      description={destination.description}
      index={index}
      actionLink=""
      actionText=""
      cardHeight="h-[420px] sm:h-[480px] lg:h-[500px]"
    >
      {/* Featured badge */}
      {destination.featured && <FeatureBadge />}
      
      {/* Location info */}
      <BottomImageBar>
        <IconContent 
          icon={<MapPinIcon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />}
          text={destination.location}
        />
      </BottomImageBar>
      
      <ContentRow fixedHeight="min-h-[1.5rem] sm:min-h-[1.75rem]" className="mb-2">
        <RatingDisplay rating={destination.rating} />
      </ContentRow>
      
      {/* Activities with improved overflow handling */}
      <ContentRow className="mb-3">
        <TagsRow 
          tags={destination.activities} 
          maxTags={3}
          className="flex-wrap"
        />
      </ContentRow>
      
      {/* Button with proper spacing for all screen sizes */}
      <ContentRow className="mt-auto pb-2 sm:pb-3 lg:pb-4">
        <Button 
          variant="primary" 
          href={`/destinations/${destination.id}`}
          className="w-full text-center justify-center text-xs sm:text-sm py-1.5 sm:py-2 lg:py-2.5"
        >
          Khám phá ngay
        </Button>
      </ContentRow>
    </BaseCard>
  );
};

const DestinationsSection = () => {
  const lightBlue = "rgba(230, 245, 255, 0.85)";
  
  return (
    <div className="relative bg-white">
      <CarouselSection
        id="destinations"
        title="Khám phá Việt Nam"
        subtitle="Điểm đến nổi bật"
        description="Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc. Hãy khám phá những điểm đến tuyệt vời nhất tại đây."
        viewAllLink="/destinations"
        viewAllText="Xem tất cả điểm đến"
        items={destinations}
        renderItem={(destination, index) => <DestinationCard destination={destination} index={index} />}
        animatedIcon={<AnimatedLocationIcon />}
        backgroundStyle="bg-white"
        decorativeStyle="travel"
      />
      
      <SectionDivider 
        topColor="white"
        bottomColor={lightBlue}
        type="wave" 
        height={60}
      />
    </div>
  );
};

export default DestinationsSection;
