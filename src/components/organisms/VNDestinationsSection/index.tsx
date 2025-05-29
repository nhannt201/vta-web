'use client';
import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPinIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/solid';
import Link from 'next/link';
import { Paragraph, Subtitle, Title } from '@/components/atoms/Typography';
import Image from 'next/image';

interface VNDestinationContentProps {
  subtitle?: string;
  title?: string;
  description?: string;
}

interface VNDestinationsSectionProps {
  content?: VNDestinationContentProps;
}

// Function to generate current date in DDMMYYYY format
const getCurrentDateFormatted = () => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}${month}${year}`;
};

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
    href: `/ve-may-bay?dtcr=SGNHAN${getCurrentDateFormatted()}`
  },
  {
    id: 2,
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    description:
      'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới.',
    rating: 4.8,
    activities: ['Thăm động', 'Chèo thuyền'],
    mapPosition: { top: '16%', left: '36%' }, // Position on map
    boxPosition: 'top-right', // Box position relative to map
    color: 'bg-blue-500',
    image: '/images/destinations/halong.jpg', // Mock image path
    href: `/ve-may-bay?dtcr=SGNHPH${getCurrentDateFormatted()}`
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
    href: `/ve-may-bay?dtcr=HANPQC${getCurrentDateFormatted()}`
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
    href: `/ve-may-bay?dtcr=SGNDAD${getCurrentDateFormatted()}`
  },
];

const VNDestinationsSection: React.FC<VNDestinationsSectionProps> = ({ content }) => {
  const SIZE_FIXED = 650; // Fixed size for the map
  // Calculate arrow paths on component mount and window resize
  const [arrowPaths, setArrowPaths] = React.useState<Record<string, string>>(
    {},
  );
  const [isMapVisible, setIsMapVisible] = React.useState(true);
  const [mapInView, setMapInView] = React.useState(false);
  const [showPathLines, setShowPathLines] = React.useState(true);

  // Track which destination is being hovered over
  const [hoveredDestination, setHoveredDestination] = React.useState<
    number | null
  >(null);

  // Track map focus state for zoom effect
  const [mapFocus, setMapFocus] = React.useState({
    isZoomed: false,
    position: { x: 0, y: 0 }, // Center position to focus on
    scale: 1,
  });

  // Animation sequence control
  const mapRef = React.useRef<HTMLDivElement>(null);
  const mapContainerRef = React.useRef<HTMLDivElement>(null); // New ref for click outside detection

  // Get current hovered destination details
  const currentDestination = topDestinations.find(
    d => d.id === hoveredDestination,
  );

  // Click handler simply sets the hovered destination (no expanded view)
  const handleDestinationClick = (destination: (typeof topDestinations)[0]) => {
    if (hoveredDestination === destination.id) {
      setHoveredDestination(null); // Toggle off if already selected
    } else {
      setHoveredDestination(destination.id); // Set new destination
    }
  };

  // Reset state when clicking outside map area
  const resetMapState = () => {
    setHoveredDestination(null);
    setMapFocus({
      isZoomed: false,
      position: { x: 0, y: 0 },
      scale: 1,
    });
  };

  // Effect for handling click outside to reset map state
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        mapContainerRef.current &&
        !mapContainerRef.current.contains(event.target as Node) &&
        hoveredDestination !== null
      ) {
        resetMapState();
      }
    }

    // Add event listener when a destination is selected
    if (hoveredDestination !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    // Cleanup listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [hoveredDestination]); // Re-run effect when hoveredDestination changes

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

      // Hide path lines on screens smaller than 1200px
      if (window.innerWidth < 1200) {
        setShowPathLines(false);
      } else {
        setShowPathLines(true);
      } const pathsObj: Record<string, string> = {};

      topDestinations.forEach(dest => {
        // Calculate dot position relative to map
        const dotX = parseInt(dest.mapPosition.left.replace('%', ''));
        const dotY = parseInt(dest.mapPosition.top.replace('%', ''));
        const dotCenterX = (dotX * SIZE_FIXED) / 100;
        const dotCenterY = (dotY * SIZE_FIXED) / 100;        // Card position relative to the entire container (700px height)
        let cardX, cardY;
        const cardHeight = 200; // Approximate height based on content
        // Container dimensions match actual layout
        const containerWidth = 1200; // SVG viewBox width
        const mapOffsetX = (containerWidth - SIZE_FIXED) / 2; // Center map horizontally
        const mapOffsetY = -10; // Dịch xuống dưới một chút từ -35

        switch (dest.boxPosition) {
          case 'top-left':
            // Right edge of left card
            cardX = mapOffsetX - 40;
            cardY = mapOffsetY + 40 + cardHeight / 2;
            break;
          case 'top-right':
            // Left edge of right card
            cardX = mapOffsetX + SIZE_FIXED + 40;
            cardY = mapOffsetY + 40 + cardHeight / 2;
            break;
          case 'bottom-left':
            // Right edge of left card
            cardX = mapOffsetX - 40;
            cardY = mapOffsetY + SIZE_FIXED - 40 - cardHeight / 2;
            break;
          case 'bottom-right':
            // Left edge of right card
            cardX = mapOffsetX + SIZE_FIXED + 40;
            cardY = mapOffsetY + SIZE_FIXED - 40 - cardHeight / 2;
            break;
          default:
            cardX = 0;
            cardY = 0;
        }        // Adjust dot position to match map offset
        const adjustedDotX = mapOffsetX + dotCenterX;
        let adjustedDotY = mapOffsetY + dotCenterY;        // Fine-tune Y position based on destination color
        if (dest.color === 'bg-blue-500') {
          // Xanh dương đúng rồi - không điều chỉnh
          adjustedDotY = adjustedDotY;
        } else if (dest.color === 'bg-green-500') {
          // Xanh lá dịch lên một ít từ vị trí viền dưới
          adjustedDotY = adjustedDotY + 20;
        } else if (dest.color === 'bg-yellow-500') {
          // Cam cần lên trên ít hơn
          adjustedDotY = adjustedDotY - 8;
        }

        // Calculate the distance and angle for proper line ending
        const dx = adjustedDotX - cardX;
        const dy = adjustedDotY - cardY;
        const angle = Math.atan2(dy, dx);        // Set dot radius to control line length based on color
        let dotRadius = 10; // Default radius

        // Adjust dot radius based on color for different line lengths
        if (dest.color === 'bg-green-500') {
          dotRadius = 15; // Xanh lá - ngắn lại
        } else if (dest.color === 'bg-yellow-500') {
          dotRadius = 15; // Cam - ngắn lại  
        } else if (dest.color === 'bg-red-500') {
          dotRadius = 6; // Đỏ - dài thêm
        } else if (dest.color === 'bg-blue-500') {
          dotRadius = 6; // Xanh dương - dài thêm
        }

        // Calculate where the line should end (at dot edge)
        const stopX = adjustedDotX - Math.cos(angle) * dotRadius;
        const stopY = adjustedDotY - Math.sin(angle) * dotRadius;

        // Create SVG path from card edge to very close to dot center
        pathsObj[dest.id] = `M${cardX},${cardY} L${stopX},${stopY}`;
      });

      setArrowPaths(pathsObj);
    };

    // Calculate initial paths
    calculatePaths();

    // Recalculate on resize
    window.addEventListener('resize', calculatePaths);

    // Use a more reliable method to detect when map is in view
    const handleScroll = () => {
      if (mapRef.current) {
        const rect = mapRef.current.getBoundingClientRect();
        // Check if map is partially in viewport
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setMapInView(true);
          // Once detected, remove the scroll listener
          window.removeEventListener('scroll', handleScroll);
        }
      }
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);

    // Check initial position (in case map is already in view on load)
    handleScroll();

    return () => {
      window.removeEventListener('resize', calculatePaths);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Add useEffect for responsive position adjustment
  React.useEffect(() => {
    // Create function to handle window resize
    const handleResize = () => {
      // If we have an expanded view and current destination, recalculate positions
      if (currentDestination) {
        const dotX = parseInt(
          currentDestination.mapPosition.left.replace('%', ''),
        );
        const dotY = parseInt(
          currentDestination.mapPosition.top.replace('%', ''),
        );

        // Adjust factors for different screen sizes
        let adjustmentFactor = 0.6;
        if (window.innerWidth < 1280) {
          adjustmentFactor = 0.5; // Less adjustment on smaller screens
        }

        const focusX = dotX / 100 - 0.5;
        const focusY = dotY / 100 - 0.5;

        setMapFocus(prev => ({
          ...prev,
          position: {
            x: focusX * adjustmentFactor,
            y: focusY * adjustmentFactor,
          },
        }));
      }
    };

    // Add resize event listener
    window.addEventListener('resize', handleResize);

    // Call it once to set initial position correctly
    handleResize();

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, [currentDestination]); // Dependency on currentDestination

  return (
    <div className="relative bg-white py-16">
      <div className="container px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto">        <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <Subtitle className="text-blue-600 mb-2">{content?.subtitle || 'Điểm đến nổi bật'}</Subtitle>
        <Title variant="h2" className="mb-4">
          {content?.title || 'Khám phá Việt Nam'}
        </Title>
        <Paragraph className="text-gray-600 mb-6 max-w-2xl mx-auto">
          {content?.description || 'Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc. Hãy khám phá những điểm đến tuyệt vời nhất tại đây.'}
        </Paragraph>
      </motion.div>

        {/* Map with destinations section - hidden on small screens */}
        {isMapVisible && (
          <div
            className="relative mb-20 hidden md:block"
            style={{ height: `700px` }}
          >
            {/* Map view */}
            <motion.div
              ref={mapContainerRef} // Add ref for click outside detection
              className="relative w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {/* Original map container code */}
              <div
                ref={mapRef} // Add ref directly to this element
                className="absolute left-1/2 transform -translate-x-1/2 overflow-hidden rounded-lg relative"
                style={{ width: `${SIZE_FIXED}px`, height: `${SIZE_FIXED}px` }}
              >
                {/* Enhanced vignette overlay with smoother gradient and no blur */}
                <motion.div
                  className="absolute inset-0 pointer-events-none z-20"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: mapFocus.isZoomed ? 1 : 0,
                  }}
                  transition={{ duration: 0.1 }}
                  style={{
                    background:
                      'radial-gradient(circle, transparent 40%, rgba(255,255,255,0.4) 60%, rgba(255,255,255,0.8) 80%, rgba(255,255,255,1) 100%)',
                    boxShadow: 'inset 0 0 70px 40px rgba(255,255,255,0.6)',
                  }}
                />

                <motion.div
                  className="absolute w-full h-full"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={
                    !mapInView
                      ? { opacity: 0, scale: 0.9 }
                      : mapFocus.isZoomed
                        ? {
                          opacity: 1,
                          scale: mapFocus.scale,
                          x: mapFocus.position.x * SIZE_FIXED * -1, // Invert for correct movement
                          y: mapFocus.position.y * SIZE_FIXED * -1,
                        }
                        : { opacity: 1, scale: 1, x: 0, y: 0 }
                  }
                  transition={{
                    duration: 0.5, // Increased transition time for smoother appearance
                    ease: 'easeOut',
                  }}
                >
                  <Image
                    src="/images/maps/vietnam.png"
                    alt="Vietnam Map"
                    width={SIZE_FIXED}
                    height={SIZE_FIXED}
                    className="object-contain"
                    priority
                  />

                  {/* Location dots on map with original staggered animation */}
                  {topDestinations.map((destination, index) => {
                    const isHovered = hoveredDestination === destination.id;
                    const otherIsHovered =
                      hoveredDestination !== null &&
                      hoveredDestination !== destination.id;

                    return (
                      <motion.div
                        key={destination.id}
                        className={`absolute h-5 w-5 rounded-full ${destination.color} z-10 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2`}
                        style={{ ...destination.mapPosition }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={
                          !mapInView
                            ? { opacity: 0, scale: 0 }
                            : isHovered
                              ? { opacity: 1, scale: 2 }
                              : otherIsHovered
                                ? { opacity: 0, scale: 0 } // Keep hiding other dots
                                : { opacity: 1, scale: 1 }
                        }
                        transition={{
                          duration: 0.5,
                          delay: mapInView ? 0.3 + index * 0.15 : 0,
                        }}
                      >
                        <motion.div
                          className="w-2 h-2 bg-white rounded-full"
                          animate={
                            isHovered
                              ? { scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] }
                              : { scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }
                          }
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>              {/* SVG layer for connection arrows with restored animations */}
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ pointerEvents: 'none' }}
                viewBox="0 0 1200 700"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Define arrow markers */}
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="7"
                    refX="9"
                    refY="3.5"
                    orient="auto"
                  >
                    <polygon
                      points="0 0, 10 3.5, 0 7"
                      fill="currentColor"
                    />
                  </marker>
                </defs>

                {showPathLines && topDestinations.map((destination, index) => {
                  const pathColor = destination.color.replace('bg-', '');
                  const strokeColor =
                    {
                      'red-500': '#ef4444',
                      'blue-500': '#3b82f6',
                      'green-500': '#22c55e',
                      'yellow-500': '#eab308',
                    }[pathColor] || '#3b82f6';

                  // Hide lines when any destination is hovered
                  const anyHovered = hoveredDestination !== null;

                  return (
                    <motion.path
                      key={destination.id}
                      d={arrowPaths[destination.id] || ''}
                      stroke={strokeColor}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      fill="none"
                      markerEnd=""
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        !mapInView
                          ? { pathLength: 0, opacity: 0 }
                          : anyHovered
                            ? { pathLength: 0, opacity: 0 } // Hide ALL lines during hover
                            : { pathLength: 1, opacity: 0.8 }
                      }
                      transition={{
                        duration: 0.6,
                        delay:
                          !hoveredDestination && mapInView
                            ? 0.6 + index * 0.2
                            : 0,
                      }}
                      style={{ color: strokeColor }}
                    />
                  );
                })}
              </svg>

              {/* Destination boxes around the map with staggered animation */}
              {topDestinations.map((destination, index) => {
                // Define positions for each box
                let positionClass = '';

                switch (destination.boxPosition) {
                  case 'top-left':
                    positionClass = 'absolute top-10 left-10 w-64';
                    break;
                  case 'top-right':
                    positionClass = 'absolute top-10 right-10 w-64';
                    break;
                  case 'bottom-left':
                    positionClass = 'absolute bottom-10 left-10 w-64';
                    break;
                  case 'bottom-right':
                    positionClass = 'absolute bottom-10 right-10 w-64';
                    break;
                }

                const isHovered = hoveredDestination === destination.id;
                const otherIsHovered =
                  hoveredDestination !== null &&
                  hoveredDestination !== destination.id;

                return (
                  <motion.div
                    key={destination.id}
                    className={`${positionClass} z-20 cursor-pointer`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    animate={
                      !mapInView
                        ? { opacity: 0, x: index % 2 === 0 ? -30 : 30 }
                        : otherIsHovered
                          ? {
                            opacity: 0.4,
                            scale: 0.95,
                            filter: 'grayscale(70%)',
                          }
                          : {
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            filter: 'grayscale(0%)',
                          }
                    }
                    transition={{
                      duration: 0.4,
                      delay:
                        !hoveredDestination && mapInView
                          ? 0.3 + index * 0.25
                          : 0,
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -5,
                      transition: { duration: 0.2 },
                    }}
                    onClick={() => handleDestinationClick(destination)}
                  >
                    {/* Add glass effect to non-hovered cards */}
                    <div
                      className={`bg-white rounded-lg overflow-hidden transition-all duration-100 
                      ${isHovered
                          ? 'shadow-xl ring-2 ring-blue-400'
                          : otherIsHovered
                            ? 'backdrop-blur-sm bg-opacity-90 shadow-md'
                            : 'hover:shadow-xl shadow-lg'
                        }`}
                    >
                      <div className="relative h-32 w-full">
                        <Image
                          src={
                            destination.image ||
                            'https://picsum.photos/400/200?random=' +
                            destination.id
                          }
                          alt={destination.title}
                          fill
                          className={`object-cover transition-all duration-150 ${isHovered ? 'scale-110' : ''}`}
                          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                          priority
                        />
                        <div
                          className={`absolute top-0 left-0 h-full w-full bg-gradient-to-b from-transparent to-black/40`}
                        ></div>
                      </div>

                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-1">
                          {destination.title}
                        </h3>
                        <p className="text-sm text-gray-600 flex items-center mb-2">
                          <MapPinIcon className="w-4 h-4 mr-1 text-blue-500" />
                          {destination.location}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {destination.activities.map((activity, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs"
                            >
                              {activity}
                            </span>
                          ))}
                        </div>
                        <div className="flex justify-end">
                          <Link href={destination.href} rel="nofollow" target='_blank'>
                            <span
                              className={`bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:shadow-md transition-all flex items-center`}
                            >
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
          </div>
        )}

        {/* Mobile version (simplified card layout without map) */}
        <div className="md:hidden mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topDestinations.map(destination => (
              <motion.div
                key={destination.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
                initial={{ y: 0, scale: 1 }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 800,
                  damping: 10,
                  mass: 0.5,
                  duration: 0.15,
                }}
              >
                {/* Image at the top of the box for mobile view */}
                <div className="relative h-40 w-full">
                  <Image
                    src={
                      destination.image ||
                      'https://picsum.photos/400/200?random=' + destination.id
                    }
                    alt={destination.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    priority
                  />
                  <div
                    className={`absolute top-0 left-0 h-full w-full bg-gradient-to-b from-transparent to-black/40`}
                  ></div>
                  {/* <div className={`absolute top-2 left-2 h-2 w-12 ${destination.color} rounded-full`}></div> */}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">
                    {destination.title}
                  </h3>
                  <p className="text-sm text-gray-600 flex items-center mb-2">
                    <MapPinIcon className="w-4 h-4 mr-1 text-blue-500" />
                    {destination.location}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {destination.activities.map((activity, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <Link href={destination.href} rel="nofollow" target='_blank'>
                      <span
                        className={`bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:shadow-md transition-all flex items-center`}
                      >
                        Khám phá
                        <ArrowRightIcon className="ml-1 h-3 w-3" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* All destinations carousel - temporarily commented out
        <CarouselSection
          id="vietnam-destinations"
          title="Tất cả điểm đến Việt Nam"
          subtitle="Đa dạng điểm tham quan"
          description="Từ những bãi biển tuyệt đẹp đến những ngọn núi hùng vĩ, khám phá vẻ đẹp đa dạng của Việt Nam."
          viewAllLink="/tour-du-lich"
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
        */}
      </div>
    </div>
  );
};

export default VNDestinationsSection;