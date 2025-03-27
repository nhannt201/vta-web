import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Button from '../../atoms/Button';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import { ArrowRightIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { MapPinIcon } from '@heroicons/react/24/solid';

// Featured destinations with hotel info
const featuredDestinations = [
  { 
    id: 1, 
    name: 'Paris', 
    country: 'Pháp', 
    hotel: 'Từ 350 khách sạn',
    image: 'https://picsum.photos/300/300?random=101' 
  },
  { 
    id: 2, 
    name: 'Tokyo', 
    country: 'Nhật Bản', 
    hotel: 'Từ 420 khách sạn',
    image: 'https://picsum.photos/300/300?random=102' 
  },
  { 
    id: 3, 
    name: 'New York', 
    country: 'Hoa Kỳ', 
    hotel: 'Từ 510 khách sạn',
    image: 'https://picsum.photos/300/300?random=103' 
  },
  { 
    id: 4, 
    name: 'Venice', 
    country: 'Ý', 
    hotel: 'Từ 280 khách sạn',
    image: 'https://picsum.photos/300/300?random=104' 
  },
];

// Simplified animation with only location pins
const AnimatedWorldMap = () => {
  const [mapInView, setMapInView] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  
  // Locations for the pins
  const locations = [
    { id: 1, top: '80px', left: '50px' },
    { id: 2, top: '150px', left: '170px' },
    { id: 3, top: '250px', left: '250px' },
    { id: 4, top: '200px', left: '350px' },
    { id: 5, top: '150px', left: '500px' },
    { id: 6, top: '280px', left: '570px' },
  ];

  // Set up intersection observer to detect when map is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setMapInView(true);
        }
      },
      { threshold: 0.3 } // Trigger when 30% of the element is visible
    );
    
    if (mapRef.current) {
      observer.observe(mapRef.current);
    }
    
    return () => {
      if (mapRef.current) observer.unobserve(mapRef.current);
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
          priority
        />
      </motion.div>
      
      {/* Location icons with staggered appearance */}
      {locations.map((location, index) => (
        <AnimatePresence key={location.id}>
          {mapInView && (
            <motion.div 
              className="absolute" 
              style={{ top: location.top, left: location.left }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1,
                opacity: 1
              }}
              transition={{ 
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2 + index * 0.1
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{
                  duration: 0.5,
                  type: "tween",
                  ease: "easeInOut",
                  delay: 0.2 + index * 0.1
                }}
              >
                <MapPinIcon className="h-7 w-7 text-blue-600" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      ))}
    </div>
  );
};

// Destination card with hotel info added
const DestinationCard = ({ destination, index }: { destination: typeof featuredDestinations[0], index: number }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden h-full group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="p-3">
        <div className="relative h-44 rounded-lg overflow-hidden">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg group-hover:text-blue-600 transition-colors mb-1">{destination.name}</h3>
        <div className="flex flex-col gap-1 mb-4">
          <p className="text-gray-600 flex items-center text-sm">
            <MapPinIcon className="w-4 h-4 mr-1 text-blue-500" />
            {destination.country}
          </p>
          <p className="text-gray-600 flex items-center text-sm">
            <BuildingOfficeIcon className="w-4 h-4 mr-1 text-blue-500" />
            {destination.hotel}
          </p>
        </div>
        
        <Link href={`/destinations/${destination.id}`}>
          <Button
            variant="primary"
            className="w-full py-2 text-sm justify-center"
          >
            Khám phá
            <ArrowRightIcon className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

const GlobalDestinationsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      {/* Top Section with Hero Content */}
      <div className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <Subtitle className="text-blue-600 mb-2">Khám phá thế giới</Subtitle>
            <div className="mb-6">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                <span className="block">KHÁM PHÁ</span>
                <span className="block">THẾ GIỚI CÙNG</span>
                <span className="text-blue-600">VIETNAM TICKETS</span>
              </h2>
            </div>
            
            <Paragraph className="mb-8 text-gray-600">
              Với hơn 500 điểm đến hấp dẫn trên toàn thế giới, Vietnam Tickets mang đến cho bạn trải nghiệm du lịch tuyệt vời với mức giá không thể tốt hơn.
            </Paragraph>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="primary" 
                href="/flights" 
                className="px-6 py-3 text-base font-medium"
              >
                Đặt vé ngay
              </Button>
              
              <Button 
                variant="outline" 
                href="/destinations" 
                className="px-6 py-3 text-base font-medium border-blue-500 text-blue-600 hover:bg-blue-50"
              >
                Khám phá điểm đến
              </Button>
            </div>
          </div>
          
          <div className="h-[400px] relative">
            <AnimatedWorldMap />
          </div>
        </div>
      </div>
      
      {/* Enhanced Popular Destinations Section with 50/50 split and centered map */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Subtitle className="text-blue-600 mb-1">Điểm đến phổ biến</Subtitle>
            <Title variant="h2" className="text-2xl sm:text-3xl">Những điểm đến hấp dẫn</Title>
          </div>
          
          <Link 
            href="/destinations" 
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Xem tất cả
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Left column - Map takes 50% of screen width - without plane animation */}
          <div className="lg:col-span-1 aspect-square relative overflow-hidden px-8 md:px-14">
            <div className="relative h-full w-full">
              <Image
                src="/images/maps/global-map.png"
                alt="World Map"
                fill
                className="object-contain"
                priority
              />
              
              {/* Animated elements on the map */}
              <motion.div 
                className="absolute"
                style={{ top: '30%', left: '40%' }}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <div className="w-5 h-5 bg-red-500 rounded-full shadow-lg shadow-red-200 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute"
                style={{ top: '40%', left: '70%' }}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 0.8
                }}
              >
                <div className="w-5 h-5 bg-blue-500 rounded-full shadow-lg shadow-blue-200 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute"
                style={{ top: '60%', left: '30%' }}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 1.6
                }}
              >
                <div className="w-5 h-5 bg-green-500 rounded-full shadow-lg shadow-green-200 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              </motion.div>
              
        
            </div>
          </div>
          
          {/* Right column - Grid of destination cards with hotel info */}
          <div className="lg:col-span-1">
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
            <div className="mt-6 text-center md:hidden">
              <Button
                variant="primary"
                href="/destinations"
                className="px-6 py-2 shadow-md inline-flex items-center justify-center text-sm"
              >
                Xem tất cả điểm đến
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalDestinationsSection;
