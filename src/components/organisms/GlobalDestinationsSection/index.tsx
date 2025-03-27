import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '../../atoms/Button';
import { Title, Subtitle, Paragraph } from '../../atoms/Typography';
import { MapPinIcon, ArrowRightIcon, GlobeAltIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';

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

// Enhanced airplane animation with just location icons - keeping plane in original orientation
const AnimatedWorldMap = () => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Base map image */}
      <div className="relative w-full h-full">
        <Image
          src="/images/world-map-dots.png"
          alt="World Map"
          fill
          className="object-contain"
          priority
        />
      </div>
      
      {/* Path for plane to follow with location markers */}
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 600 400" fill="none">
        <motion.path
          d="M50,200 C150,150 300,250 550,180"
          stroke="rgba(59, 130, 246, 0.5)"
          strokeWidth="3"
          strokeDasharray="5,5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "loop", repeatDelay: 1 }}
        />
      </svg>
      
      {/* Location icons */}
      <motion.div className="absolute" style={{ top: '200px', left: '50px' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <MapPinIcon className="h-7 w-7 text-blue-500" />
      </motion.div>
      
      <motion.div className="absolute" style={{ top: '150px', left: '170px' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <MapPinIcon className="h-7 w-7 text-blue-500" />
      </motion.div>
      
      <motion.div className="absolute" style={{ top: '250px', left: '300px' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <MapPinIcon className="h-7 w-7 text-blue-500" />
      </motion.div>
      
      <motion.div className="absolute" style={{ top: '200px', left: '450px' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <MapPinIcon className="h-7 w-7 text-blue-500" />
      </motion.div>
      
      <motion.div className="absolute" style={{ top: '180px', left: '550px' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.5 }}
      >
        <MapPinIcon className="h-7 w-7 text-blue-500" />
      </motion.div>
      
      {/* White cloud animations */}
      <motion.div
        className="absolute top-1/6 right-1/4 w-24 h-16"
        animate={{ 
          y: [0, -15, 0],
          x: [0, 10, 0],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      >
        <Image
          src="/images/cloud-vector.png"
          alt="Cloud"
          fill
          className="object-contain opacity-70"
        />
      </motion.div>
      
      <motion.div
        className="absolute bottom-1/3 left-1/5 w-32 h-20"
        animate={{ 
          y: [0, 10, 0],
          x: [0, -15, 0],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        <Image
          src="/images/cloud-vector.png"
          alt="Cloud"
          fill
          className="object-contain opacity-80"
        />
      </motion.div>
      
      {/* Airplane animation with correct orientation */}
      <motion.div
        className="absolute w-16 h-16 z-10"
        animate={{ 
          x: [0, 400],
          y: [0, -50, 0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ top: '200px', left: '50px' }}
      >
        <Image
          src="/images/herosection/plane.png"
          alt="Airplane"
          fill
          className="object-contain"
        />
      </motion.div>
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
          <div className="lg:col-span-1 aspect-square relative overflow-hidden">
            <div className="relative h-full w-full">
              <Image
                src="/images/map.png"
                alt="World Map"
                fill
                className="object-cover"
                priority
              />
              
              {/* Dotted vector line overlay */}
              <div className="absolute inset-0 z-10">
                <Image
                  src="/images/vector-line.png"
                  alt="Travel Routes"
                  fill
                  className="object-contain opacity-40"
                />
              </div>
              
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
              
              {/* Moving blue plane over the map */}
              <motion.div
                className="absolute z-20 w-12 h-12"
                animate={{
                  x: [0, 300, 0],
                  y: [50, 150, 250, 150, 50],
                  rotate: [0, 15, 0, -15, 0]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ left: '10%', top: '10%' }}
              >
                <Image
                  src="/images/herosection/plane.png"
                  alt="Airplane"
                  fill
                  className="object-contain"
                />
              </motion.div>
              
              {/* Cloud elements */}
              <motion.div
                className="absolute top-[15%] right-[20%]"
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Image
                  src="/images/cloud-vector.png"
                  alt="Cloud"
                  width={70}
                  height={40}
                  className="opacity-60"
                />
              </motion.div>
              
              <motion.div
                className="absolute bottom-[25%] left-[15%]"
                animate={{
                  y: [0, 15, 0],
                  x: [0, -10, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              >
                <Image
                  src="/images/cloud-vector.png"
                  alt="Cloud"
                  width={90}
                  height={50}
                  className="opacity-60"
                />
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
