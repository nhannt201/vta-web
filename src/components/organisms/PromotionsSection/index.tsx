"use client";
import React from 'react';
import Lottie from "lottie-react";
import salesAnimation from "@/app/animations/sales.json";
import { ClockIcon, UserGroupIcon } from '@heroicons/react/24/solid';
import CarouselSection from '../../molecules/CarouselSection';
import SectionDivider from '@/components/atoms/SectionDivider';
import {
  BaseCard,
  ContentRow,
  RatingDisplay,
  PriceDisplay,
  FeatureBadge,
  DiscountBadge,
  BottomImageBar,
  IconContent
} from '../../molecules/CardTemplates';
import { PromotionCardData } from '@/types/components';

// Enhanced mock data with additional info
const promotions: PromotionCardData[] = [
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

// Lottie animation wrapper
const SalesAnimationIcon = () => {
  return (
    <div className="w-24 h-24 flex items-center justify-center">
      <Lottie 
        animationData={salesAnimation} 
        loop={true}
      />
    </div>
  );
};

const PromotionCard = ({ promo, index }: { promo: PromotionCardData, index: number }) => {
  return (
    <BaseCard
      id={promo.id}
      image={promo.image}
      title={promo.title}
      description={promo.description}
      index={index}
      actionLink=""
      actionText=""
      cardHeight="h-[400px] sm:h-[450px] lg:h-[470px]" // Improved height for larger screens
    >
      {/* Featured badge */}
      {promo.featured && <FeatureBadge />}
      
      {/* Discount badge */}
      <DiscountBadge text={promo.discount} />
      
      {/* Duration and guests info */}
      <BottomImageBar>
        <IconContent 
          icon={<ClockIcon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />}
          text={promo.duration}
        />
        <IconContent 
          icon={<UserGroupIcon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />}
          text={promo.guests}
        />
      </BottomImageBar>
      
      <ContentRow fixedHeight="min-h-[1.5rem] sm:min-h-[1.75rem]" className="mt-auto mb-2">
        <RatingDisplay rating={promo.rating} />
      </ContentRow>
      
      {/* Price with action button - better spacing for all screens */}
      <ContentRow className="mb-1 mt-auto">
        <PriceDisplay 
          price={promo.price} 
          originalPrice={promo.originalPrice}
          actionLink={promo.link}
          actionText="Đặt ngay"
        />
      </ContentRow>
    </BaseCard>
  );
};

const PromotionsSection = () => {
  const lightOrange = "rgba(255, 243, 230, 0.85)";
  
  return (
    <div className="relative" style={{ backgroundColor: lightOrange }}>
      <CarouselSection
        id="promotions"
        title="Khuyến mãi đang diễn ra"
        subtitle="Ưu đãi đặc biệt"
        description="Săn ngay những ưu đãi tốt nhất để có chuyến đi tiết kiệm với giá không thể tốt hơn."
        viewAllLink="/promotions"
        viewAllText="Xem tất cả khuyến mãi"
        items={promotions}
        renderItem={(promo, index) => <PromotionCard promo={promo} index={index} />}
        animatedIcon={<SalesAnimationIcon />}
        backgroundStyle="bg-transparent" // Make transparent to let parent container handle background
        decorativeStyle="promo"
      />
      
      <SectionDivider 
        topColor={lightOrange} 
        bottomColor="white" 
        type="mountains" 
        height={80}
      />
    </div>
  );
};

export default PromotionsSection;
