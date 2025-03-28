"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, GlobeAsiaAustraliaIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import CarouselSection from '../../molecules/CarouselSection';
import Button from '../../atoms/Button';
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
import Link from 'next/link';
import { Paragraph, Subtitle, Title } from '@/components/atoms/Typography';
import Image from 'next/image';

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

// Top destinations to be displayed around the map
const topDestinations = [
  {
    id: 1,
    title: 'Sapa',
    location: 'Lào Cai, Việt Nam',
    description: 'Thị trấn miền núi nổi tiếng với ruộng bậc thang.',
    rating: 4.6,
    activities: ['Trekking', 'Homestay'],
    mapPosition: { top: '7%', left: '15%' }, // Position on map
    boxPosition: 'top-left', // Box position relative to map
    color: 'bg-yellow-500',
    image: '/images/destinations/sapa.png', // Mock image path
  },
  {
    id: 2,
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    description: 'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới.',
    rating: 4.8,
    activities: ['Thăm động', 'Chèo thuyền'],
    mapPosition: { top: '16%', left: '36%' }, // Position on map
    boxPosition: 'top-right', // Box position relative to map
    color: 'bg-blue-500',
    image: '/images/destinations/halong.jpg', // Mock image path
  },
  {
    id: 3,
    title: 'Phú Quốc',
    location: 'Kiên Giang, Việt Nam',
    description: 'Hòn đảo thiên đường với bãi biển cát trắng.',
    rating: 4.7,
    activities: ['Tắm biển', 'Lặn ngắm san hô'],
    mapPosition: { top: '81%', left: '17%' }, // Position on map
    boxPosition: 'bottom-left', // Box position relative to map  
    color: 'bg-green-500',
    image: '/images/destinations/phuquoc.jpg', // Mock image path
  },
  {
    id: 4,
    title: 'Hội An',
    location: 'Quảng Nam, Việt Nam',
    description: 'Thành phố cổ Hội An là điểm đến được UNESCO công nhận.',
    rating: 4.9,
    activities: ['Phố cổ', 'Đèn lồng'],
    mapPosition: { top: '45%', left: '42%' }, // Position on map
    boxPosition: 'bottom-right', // Box position relative to 
    color: 'bg-red-500',
    image: '/images/destinations/hoian.jpg', // Mock image path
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

const VNDestinationsSection = () => {  
  // Calculate arrow paths on component mount and window resize
  const [arrowPaths, setArrowPaths] = React.useState<Record<string, string>>({});
  const [isMapVisible, setIsMapVisible] = React.useState(true);
  const [mapInView, setMapInView] = React.useState(false);
  
  // Animation sequence control
  const mapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // Function to calculate paths and check if map should be visible
    const calculatePaths = () => {
      // Hide map on small screens (under 768px)
      if (window.innerWidth < 768) {
        setIsMapVisible(false);
        return;
      } else {
        setIsMapVisible(true);
      }
      
      const pathsObj: Record<string, string> = {};
      
      topDestinations.forEach((dest) => {
        // Get responsive container dimensions
        const container = document.querySelector('.container');
        if (!container) return;
        
        const containerRect = container.getBoundingClientRect();
        const mapCenter = containerRect.width / 2;
        
        // Calculate dot exact center position and radius
        const dotX = parseInt(dest.mapPosition.left.replace('%', ''));
        const dotY = parseInt(dest.mapPosition.top.replace('%', ''));
        const dotCenterX = mapCenter - 800/2 + (dotX * 800 / 100);
        const dotCenterY = (dotY * 800 / 100);
        
        // Card position based on its location
        let cardX, cardY;
        const cardWidth = 256; // Width of destination card (w-64)
        
        switch(dest.boxPosition) {
          case 'top-left':
            // Right edge of the card
            cardX = cardWidth + 40;
            cardY = 80;
            break;
          case 'top-right':
            // Left edge of the card
            cardX = containerRect.width - 100;
            cardY = 100;
            break;
          case 'bottom-left':
            // Right edge of the card
            cardX = cardWidth + 40;
            cardY = 620;
            break;
          case 'bottom-right':
            // Left edge of the card
            cardX = containerRect.width - 170;
            cardY = 550;
            break;
          default:
            cardX = 0;
            cardY = 0;
        }
        
        // Adjust dot radius based on direction to fix arrow endings
        let dotRadius = 6; // Base size for dot hit area
        
        // For right side arrows (which currently don't touch the dots), use a smaller radius
        if (dest.boxPosition === 'top-right') {
          dotRadius = -8; // Smaller value to extend the arrow closer to dot center
        }
        
        // Special adjustment for Hội An (bottom-right) to make arrow end lower
        if (dest.boxPosition === 'bottom-right') {
          dotRadius = -10; // More negative value to make the arrow go further down
        }
        
        // For left side arrows (which go through the dots), use a larger radius
        if (dest.boxPosition === 'top-left' || dest.boxPosition === 'bottom-left') {
          dotRadius = 22; // Larger value to stop the arrow earlier
        }
        
        // Calculate the angle to determine where the arrow should stop at the dot's edge
        const angle = Math.atan2(dotCenterY - cardY, dotCenterX - cardX);
        const stopX = dotCenterX - Math.cos(angle) * dotRadius;
        const stopY = dotCenterY - Math.sin(angle) * dotRadius;
        
        // Create SVG path from card to dot's edge (not center)
        pathsObj[dest.id] = `M${cardX},${cardY} L${stopX},${stopY}`;
      });
      
      setArrowPaths(pathsObj);
    };
    
    // Calculate initial paths
    calculatePaths();
    
    // Recalculate on resize
    window.addEventListener('resize', calculatePaths);
    
    // Capture the current ref value to use in cleanup
    const currentMapRef = mapRef.current;
    
    // Set up intersection observer to detect when map is in view
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setMapInView(true);
          // Once map is in view, unobserve so it doesn't get set to false when scrolled past
          if (currentMapRef) observer.unobserve(currentMapRef);
        }
      },
      { threshold: 0.2 } // Trigger when 20% of the element is visible (reduced threshold for earlier activation)
    );
    
    if (currentMapRef) {
      observer.observe(currentMapRef);
    }
    
    return () => {
      window.removeEventListener('resize', calculatePaths);
      if (currentMapRef) observer.unobserve(currentMapRef);
    };
  }, []);

  return (
    <div className="relative bg-white py-16">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Subtitle className="text-blue-600 mb-2">Điểm đến nổi bật</Subtitle>
          <Title variant="h2" className="mb-4">Khám phá Việt Nam</Title>
          <Paragraph className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc. 
            Hãy khám phá những điểm đến tuyệt vời nhất tại đây.
          </Paragraph>
          
        </motion.div>
        
        {/* Map with destinations section - hidden on small screens */}
        {isMapVisible && (
          <motion.div 
            ref={mapRef}
            className="relative mb-20 hidden md:block" 
            style={{ height: '700px' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            {/* Center Vietnam Map */}
            <motion.div 
              className="absolute left-1/2 transform -translate-x-1/2" 
              style={{ width: '800px', height: '800px' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={mapInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Image 
                src="/images/maps/vietnam.png"
                alt="Vietnam Map"
                width={800}
                height={800}
                className="object-contain"
              />
              
              {/* Location dots on map with staggered animation */}
              {topDestinations.map((destination, index) => (
                <motion.div 
                  key={destination.id}
                  className={`absolute h-5 w-5 rounded-full ${destination.color} z-10 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2`}
                  style={{ ...destination.mapPosition }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={mapInView ? 
                    { opacity: 1, scale: 1 } : 
                    { opacity: 0, scale: 0 }
                  }
                  transition={{ 
                    duration: 0.5, 
                    delay: mapInView ? 0.8 + (index * 0.2) : 0
                  }}
                >
                  <motion.div 
                    className="w-2 h-2 bg-white rounded-full"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                </motion.div>
              ))}
            </motion.div>
            
            {/* SVG layer for connection arrows - with dynamic paths */}
            <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
              {/* Use calculated paths for each destination */}
              {topDestinations.map((destination, index) => {
                const pathColor = destination.color.replace('bg-', '');
                const strokeColor = {
                  'red-500': '#ef4444',
                  'blue-500': '#3b82f6',
                  'green-500': '#22c55e',
                  'yellow-500': '#eab308'
                }[pathColor] || '#3b82f6';
                
                return (
                  <motion.path 
                    key={destination.id}
                    d={arrowPaths[destination.id] || ''}
                    stroke={strokeColor}
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={mapInView ? 
                      { pathLength: 1, opacity: 0.8 } : 
                      { pathLength: 0, opacity: 0 }
                    }
                    transition={{ 
                      duration: 1, 
                      delay: mapInView ? 1.6 + (index * 0.3) : 0
                    }}
                  />
                );
              })}
            </svg>
            
            {/* Destination boxes around the map - staggered animation */}
            {topDestinations.map((destination, index) => {
              // Define positions for each box
              let positionClass = "";
              
              switch(destination.boxPosition) {
                case 'top-left':
                  positionClass = "absolute top-10 left-10 w-64";
                  break;
                case 'top-right':
                  positionClass = "absolute top-10 right-10 w-64";
                  break;
                case 'bottom-left':
                  positionClass = "absolute bottom-10 left-10 w-64";
                  break;
                case 'bottom-right':
                  positionClass = "absolute bottom-10 right-10 w-64";
                  break;
              }
              
              return (
                <motion.div 
                  key={destination.id} 
                  className={positionClass}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={mapInView ? 
                    { opacity: 1, x: 0 } : 
                    { opacity: 0, x: index % 2 === 0 ? -30 : 30 }
                  }
                  transition={{ 
                    duration: 0.5, 
                    delay: mapInView ? 1.2 + (index * 0.2) : 0
                  }}
                >
                  {/* All boxes have consistent white background styling */}
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    {/* Image at the top of the box */}
                    <div className="relative h-32 w-full">
                      <Image 
                        src={destination.image || "https://picsum.photos/400/200?random=" + destination.id}
                        alt={destination.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                      />
                      <div className={`absolute top-0 left-0 h-full w-full bg-gradient-to-b from-transparent to-black/40`}></div>
                      {/* <div className={`absolute top-2 left-2 h-2 w-12 ${destination.color} rounded-full`}></div> */}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-1">{destination.title}</h3>
                      <p className="text-sm text-gray-600 flex items-center mb-2">
                        <MapPinIcon className="w-4 h-4 mr-1 text-blue-500" />
                        {destination.location}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {destination.activities.map((activity, idx) => (
                          <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
                            {activity}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-end">
                        <Link href={`/destinations/${destination.id}`}>
                          <span className={`bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:shadow-md transition-all flex items-center`}>
                            Khám phá 
                            <ArrowRightIcon className="ml-1 h-3 w-3" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
        
        {/* Mobile version (simplified card layout without map) */}
        <div className="md:hidden mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topDestinations.map((destination) => (
              <div key={destination.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Image at the top of the box for mobile view */}
                <div className="relative h-40 w-full">
                  <Image 
                    src={destination.image || "https://picsum.photos/400/200?random=" + destination.id}
                    alt={destination.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  />
                  <div className={`absolute top-0 left-0 h-full w-full bg-gradient-to-b from-transparent to-black/40`}></div>
                  {/* <div className={`absolute top-2 left-2 h-2 w-12 ${destination.color} rounded-full`}></div> */}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{destination.title}</h3>
                  <p className="text-sm text-gray-600 flex items-center mb-2">
                    <MapPinIcon className="w-4 h-4 mr-1 text-blue-500" />
                    {destination.location}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {destination.activities.map((activity, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
                        {activity}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <Link href={`/destinations/${destination.id}`}>
                      <span className={`bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:shadow-md transition-all flex items-center`}>
                        Khám phá 
                        <ArrowRightIcon className="ml-1 h-3 w-3" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* All destinations carousel */}
        <CarouselSection
          id="vietnam-destinations"
          title="Tất cả điểm đến Việt Nam"
          subtitle="Đa dạng điểm tham quan"
          description="Từ những bãi biển tuyệt đẹp đến những ngọn núi hùng vĩ, khám phá vẻ đẹp đa dạng của Việt Nam."
          viewAllLink="/destinations/vietnam"
          viewAllText="Xem tất cả điểm đến"
          items={destinations}
          renderItem={(destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination as DestinationCardData}
              index={index}
            />
          )}
          animatedIcon={<AnimatedLocationIcon />}
          backgroundStyle="bg-white"
          decorativeStyle="location"
        />
      </div>
    </div>
  );
};

export default VNDestinationsSection;
