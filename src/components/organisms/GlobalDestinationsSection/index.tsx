'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Button from '../../atoms/Button';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import {
  ArrowRightIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline';
import { MapPinIcon } from '@heroicons/react/24/solid';

interface GlobalDestinationContentProps {
  subtitle?: string;
  mainTitle?: string;
  description?: string;
  buttonText?: string;
  popularSubtitle?: string;
  popularTitle?: string;
}

interface GlobalDestinationsSectionProps {
  content?: GlobalDestinationContentProps;
}

// Function to generate current date in DDMMYYYY format
const getCurrentDateFormatted = () => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}${month}${year}`;
};

// Featured destinations with hotel info
const featuredDestinations = [
  {
    id: 1,
    name: 'Paris',
    country: 'Pháp',
    hotel: 'Từ 350 khách sạn',
    price: 'Từ 12,500,000 VND',
    href: `/ve-may-bay?dtcr=HANCDG${getCurrentDateFormatted()}`,
    image:
      '/images/destinations/paris.jpg',
  },
  {
    id: 2,
    name: 'New York',
    country: 'Hoa Kỳ',
    hotel: 'Từ 510 khách sạn',
    price: 'Từ 25,800,000 VND',
    href: `/ve-may-bay?dtcr=HANNYC${getCurrentDateFormatted()}`,
    image:
      '/images/destinations/new-york.jpg',
  },
  {
    id: 3,
    name: 'London',
    country: 'Anh Quốc',
    hotel: 'Từ 480 khách sạn',
    price: 'Từ 21,300,000 VND',
    href: `/ve-may-bay?dtcr=HANLON${getCurrentDateFormatted()}`,
    image:
      '/images/destinations/london.jpg',
  },
  {
    id: 4,
    name: 'Dubai',
    country: 'UAE',
    hotel: 'Từ 320 khách sạn',
    price: 'Từ 18,900,000 VND',
    href: `/ve-may-bay?dtcr=HANDXB${getCurrentDateFormatted()}`,
    image:
      '/images/destinations/dubai.jpg',
  },
];

// Simplified animation with location images and names
const AnimatedWorldMap = () => {
  const [mapInView, setMapInView] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const [screenSize, setScreenSize] = useState<'sm' | 'md' | 'lg'>('lg');

  // Update screen size based on window width
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 640) {
          setScreenSize('sm');
        } else if (window.innerWidth < 1024) {
          setScreenSize('md');
        } else {
          setScreenSize('lg');
        }
      }
    };

    // Set initial size
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Clean up
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Locations for the map with responsive positioning for different screen sizes
  const locations = [
    {
      id: 1,
      name: 'Vancouver',
      image:
        '/images/destinations/vancouver.jpg',
      position: {
        sm: { top: '25%', left: '15%' },
        md: { top: '28%', left: '14%' },
        lg: { top: '30%', left: '12%' },
      },
    },
    {
      id: 2,
      name: 'New York',
      image:
        '/images/destinations/new-york.jpg',
      position: {
        sm: { top: '28%', left: '27%' },
        md: { top: '32%', left: '26%' },
        lg: { top: '35%', left: '25%' },
      },
    },
    {
      id: 3,
      name: 'London',
      image:
        '/images/destinations/london.jpg',
      position: {
        sm: { top: '22%', left: '45%' },
        md: { top: '23%', left: '43%' },
        lg: { top: '25%', left: '42%' },
      },
    },
    {
      id: 4,
      name: 'Dubai',
      image:
        '/images/destinations/dubai.jpg',
      position: {
        sm: { top: '35%', left: '60%' },
        md: { top: '36%', left: '57%' },
        lg: { top: '38%', left: '55%' },
      },
    },
    {
      id: 5,
      name: 'Sydney',
      image:
        '/images/destinations/sydney.jpg',
      position: {
        sm: { top: '72%', left: '82%' },
        md: { top: '71%', left: '80%' },
        lg: { top: '70%', left: '78%' },
      },
    },
    {
      id: 6,
      name: 'Tokyo',
      image:
        '/images/destinations/tokyo.jpg',
      position: {
        sm: { top: '29%', left: '86%' },
        md: { top: '30%', left: '84%' },
        lg: { top: '32%', left: '82%' },
      },
    },
  ];

  // Set up intersection observer to detect when map is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setMapInView(true);
        }
      },
      { threshold: 0.3 }, // Trigger when 30% of the element is visible
    );

    const currentRef = mapRef.current; // Store reference in a variable

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div ref={mapRef} className="relative w-full h-full overflow-hidden">
      {/* Base map image - only shown when in view */}
      <motion.div
        className="relative w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: mapInView ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/images/maps/global-dots.png"
          alt="World Map"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 80vw, 70vw"
          priority
        />
      </motion.div>

      {/* Location images with names and staggered appearance */}
      {locations.map((location, index) => (
        <AnimatePresence key={location.id}>
          {mapInView && (
            <motion.div
              className="absolute"
              style={{
                top: location.position[screenSize].top,
                left: location.position[screenSize].left,
                // Ensure the location marker doesn't get cut off at the edges
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: 0.2 + index * 0.1,
              }}
            >
              <motion.div
                className="flex flex-col items-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 0.5,
                  type: 'tween',
                  ease: 'easeInOut',
                  delay: 0.2 + index * 0.1,
                }}
              >
                {/* Circular image */}
                <div className="relative h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full overflow-hidden border-2 border-white shadow-lg mb-1">
                  <Image
                    src={location.image}
                    alt={location.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 32px, (max-width: 768px) 40px, 48px"
                  />
                  {/* Pulsing effect */}
                  <motion.div
                    className="absolute inset-0 bg-blue-500 mix-blend-overlay"
                    animate={{
                      opacity: [0, 0.3, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: 'loop',
                    }}
                  />
                </div>

                {/* Location name */}
                <motion.div
                  className="bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium shadow-md whitespace-nowrap"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                >
                  {location.name}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      ))}
    </div>
  );
};

// Destination card with hotel info added and responsive improvements
const DestinationCard = ({
  destination,
  index,
}: {
  destination: (typeof featuredDestinations)[0];
  index: number;
}) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden h-full group hover:shadow-xl transition-all duration-300 flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: '0 25px 30px -12px rgba(0, 0, 0, 0.2)' }}
    >
      <div className="p-2">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>

          {/* Price tag that appears on hover with enhanced visibility */}
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-white font-bold text-xl drop-shadow-lg">
              {destination.price}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <Link href={destination.href} prefetch target='_blank' rel="nofollow">
          <h3 className="font-bold text-lg group-hover:text-blue-600 transition-colors mb-1">
            {destination.name}
          </h3>
        </Link>
        <div className="flex flex-col gap-1 mb-4">
          <p className="text-gray-600 flex items-center text-sm">
            <MapPinIcon className="w-4 h-4 mr-1 text-blue-500 flex-shrink-0" />
            <span className="truncate">{destination.country}</span>
          </p>
          <p className="text-gray-600 flex items-center text-sm">
            <BuildingOfficeIcon className="w-4 h-4 mr-1 text-blue-500 flex-shrink-0" />
            <span className="truncate">{destination.hotel}</span>
          </p>
        </div>

        <div className="mt-auto">
          <Link href={destination.href} prefetch target='_blank' rel="nofollow">
            <Button
              variant="primary"
              className="w-full py-2 text-sm justify-center cursor-pointer"
            >
              Khám phá
              <ArrowRightIcon className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const GlobalDestinationsSection: React.FC<GlobalDestinationsSectionProps> = ({ content }) => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      {/* Top Section with Hero Content */}
      <div className="container mb-16 px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Subtitle className="text-blue-600 mb-2">
                {content?.subtitle || 'Khám phá thế giới'}
              </Subtitle>
            </motion.div>
            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                {content?.mainTitle ? (
                  <span className="block">{content.mainTitle}</span>
                ) : (
                  <>
                    <span className="block">KHÁM PHÁ</span>
                    <span className="block">THẾ GIỚI CÙNG</span>
                    <span className="text-blue-600">VIETNAM TICKETS</span>
                  </>
                )}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <Paragraph className="mb-8 text-gray-600">
                {content?.description || 'Với hơn 500 điểm đến hấp dẫn trên toàn thế giới, Vietnam Tickets mang đến cho bạn trải nghiệm du lịch tuyệt vời với mức giá không thể tốt hơn.'}
              </Paragraph>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <Button
                variant="primary"
                href="/ve-may-bay"
                className="px-6 py-3 text-base font-medium"
              >
                {content?.buttonText || 'Đặt vé ngay'}
              </Button>

              {/* <Button
                variant="outline"
                href="/tour-du-lich"
                className="px-6 py-3 text-base font-medium border-blue-500 text-blue-600 hover:bg-blue-50"
              >
                Khám phá điểm đến
              </Button> */}
            </motion.div>
          </motion.div>

          <motion.div
            className="h-[400px] relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <AnimatedWorldMap />
          </motion.div>
        </div>
      </div>

      {/* Enhanced Popular Destinations Section with 50/50 split and centered map */}
      <motion.div
        className="container px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <Subtitle className="text-blue-600 mb-1">
              {content?.popularSubtitle || 'Điểm đến phổ biến'}
            </Subtitle>
            <Title variant="h2" className="text-2xl sm:text-3xl">
              {content?.popularTitle || 'Những điểm đến hấp dẫn'}
            </Title>
          </div>

          {/* <Link
            href="/tour-du-lich"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Xem tất cả
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link> */}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Left column - Map takes 50% of screen width - without plane animation */}
          <motion.div
            className="lg:col-span-1 aspect-square relative overflow-hidden px-8 md:px-14"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-full w-full">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/maps/global-map.png"
                  alt="World Map"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 80vw, 70vw"
                  priority
                />
              </div>

              {/* Animated dots on the map - Start with a delay after the map begins to appear */}
              <motion.div
                className="absolute"
                style={{ top: '37%', left: '7.5%' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 1.2,
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                  }}
                  className="w-5 h-5 bg-blue-500 rounded-full shadow-lg shadow-blue-200 flex items-center justify-center"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                </motion.div>
              </motion.div>

              {/* Remaining dot animations with increased delays */}
              <motion.div
                className="absolute"
                style={{ top: '27%', left: '55%' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 1.5,
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                  }}
                  className="w-5 h-5 bg-orange-500 rounded-full shadow-lg shadow-orange-200 flex items-center justify-center"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                </motion.div>
              </motion.div>

              <motion.div
                className="absolute"
                style={{ top: '57.5%', left: '50%' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 1.8,
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                  }}
                  className="w-5 h-5 bg-blue-500 rounded-full shadow-lg shadow-blue-200 flex items-center justify-center"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                </motion.div>
              </motion.div>

              <motion.div
                className="absolute"
                style={{ top: '48%', left: '74%' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 2.1,
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                  }}
                  className="w-5 h-5 bg-orange-500 rounded-full shadow-lg shadow-orange-200 flex items-center justify-center"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right column - Grid of destination cards with hotel info */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featuredDestinations.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  index={index}
                />
              ))}
            </div>

            {/* Mobile view "See all" button */}
            {/* <motion.div
              className="mt-6 text-center md:hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Button
                variant="primary"
                href="/destinations"
                className="px-6 py-2 shadow-md inline-flex items-center justify-center text-sm"
              >
                Xem tất cả điểm đến
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Button>
            </motion.div> */}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default GlobalDestinationsSection;
