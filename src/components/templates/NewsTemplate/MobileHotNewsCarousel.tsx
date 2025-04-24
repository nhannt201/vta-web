import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  FireIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';

interface MobileHotNewsCarouselProps {
  hotNews: NewsItem[];
}

const MobileHotNewsCarousel: React.FC<MobileHotNewsCarouselProps> = ({
  hotNews,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize autoplay
  useEffect(() => {
    // Don't run any logic if there are no news items
    if (!hotNews.length) return;

    const startAutoPlay = () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }

      if (isAutoPlaying && hotNews.length > 1) {
        autoPlayTimerRef.current = setInterval(() => {
          setActiveIndex(prev => (prev + 1) % hotNews.length);
        }, 5000); // Change slide every 5 seconds
      }
    };

    startAutoPlay();

    // Clean up timer on component unmount
    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [isAutoPlaying, hotNews.length, activeIndex]);

  const nextSlide = () => {
    if (!hotNews.length) return;
    setActiveIndex(prev => (prev + 1) % hotNews.length);
    // Pause autoplay temporarily when manually navigating
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const prevSlide = () => {
    if (!hotNews.length) return;
    setActiveIndex(prev => (prev - 1 + hotNews.length) % hotNews.length);
    // Pause autoplay temporarily when manually navigating
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Handle dot navigation
  const goToSlide = (index: number) => {
    setActiveIndex(index);
    // Pause autoplay temporarily when manually navigating
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Return null if there are no news items, but AFTER defining all hooks
  if (!hotNews.length) return null;

  return (
    <div className="mb-6 md:hidden mt-3">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 10 }}
            transition={{
              repeat: Infinity,
              repeatType: 'reverse',
              duration: 0.5,
            }}
          >
            <FireIcon className="h-[1.25em] w-[1.25em] text-red-600" />
          </motion.div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
            Tin Hot
          </h2>
        </div>

        <Link
          href="/tim-kiem?q=hot"
          className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-xs xs:text-sm font-medium"
        >
          <span>Xem tất cả</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="relative overflow-hidden rounded-xl shadow-md">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {hotNews.map(news => (
            <div key={news.id} className="w-full flex-shrink-0 relative">
              <div className="relative h-60 sm:h-64 w-full">
                <Image
                  src={news.image?.url || '/images/placeholder.jpg'}
                  alt={news.title}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                {/* Hot badge with animation */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute top-2.5 right-2.5 z-10 bg-red-600 text-white px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-0.5 shadow-md"
                >
                  <FireIcon className="h-2.5 w-2.5" />
                  <span>Hot</span>
                </motion.div>

                <div className="absolute bottom-0 left-0 p-3 sm:p-4 w-full">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-white/90 text-xs mb-1.5 sm:mb-2">
                    <div className="bg-blue-600 px-1.5 py-0.5 rounded-md">
                      {news.category?.name || 'Tin tức'}
                    </div>
                    {/* <div className="flex items-center">
                      <EyeIcon className="h-2.5 w-2.5 mr-0.5" />
                      <span>
                        {news.documentId && viewCounts[news.documentId] !== undefined
                          ? viewCounts[news.documentId]
                          : 0}
                      </span>
                    </div> */}
                    <div className="flex items-center">
                      <CalendarIcon className="h-2.5 w-2.5 mr-0.5" />
                      <span>{formatDate(news.publishedAt || news.updatedAt)}</span>
                    </div>
                  </div>

                  <h3 className="text-xs xs:text-sm font-bold text-white mb-2 line-clamp-2">
                    {news.title}
                  </h3>

                  <div className="flex justify-between items-center">
                    <p className="text-white/80 text-xs line-clamp-1 hidden sm:block mr-2 max-w-[60%]">
                      {news.excerpt}
                    </p>

                    <Link
                      href={`/tin-tuc/${news.slug}`}
                      className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-medium hover:bg-white/30 transition-colors"
                    >
                      Đọc tiếp
                      <ChevronRightIcon className="h-2.5 w-2.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          ))}
        </div>

        {/* Navigation dots - hidden on small screens */}
        <div className="absolute bottom-1.5 left-0 right-0 hidden sm:flex gap-1.5 justify-center">
          {hotNews.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`
                transition-all rounded-sm
                ${activeIndex === index
                  ? 'w-5 h-1 bg-white'
                  : 'w-1.5 h-1 bg-white/40 hover:bg-white/60'
                }
              `}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation buttons with consistent sizes */}
        {hotNews.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default MobileHotNewsCarousel;
