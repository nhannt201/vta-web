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

// Enhanced mock data for destinations
// const destinations: DestinationCardData[] = [
//   {
//     id: 1,
//     image: 'https://picsum.photos/800/600?random=20',
//     title: 'Hạ Long Bay',
//     location: 'Quảng Ninh, Việt Nam',
//     description:
//       'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới, nổi tiếng với hàng nghìn hòn đảo đá vôi và vùng biển xanh trong.',
//     rating: 4.8,
//     activities: ['Thăm động', 'Chèo thuyền', 'Lặn biển', 'Câu cá', 'Leo núi'],
//     featured: true,
//   },
//   {
//     id: 2,
//     image: 'https://picsum.photos/800/600?random=21',
//     title: 'Hội An',
//     location: 'Quảng Nam, Việt Nam',
//     description:
//       'Thành phố cổ Hội An là điểm đến được UNESCO công nhận với kiến trúc độc đáo và không khí yên bình đầy mê hoặc.',
//     rating: 4.9,
//     activities: ['Phố cổ', 'Đèn lồng', 'Ẩm thực'],
//     featured: true,
//   },
//   {
//     id: 3,
//     image: 'https://picsum.photos/800/600?random=22',
//     title: 'Phú Quốc',
//     location: 'Kiên Giang, Việt Nam',
//     description:
//       'Hòn đảo thiên đường với bãi biển cát trắng, nước biển trong xanh và ẩm thực hải sản phong phú.',
//     rating: 4.7,
//     activities: ['Tắm biển', 'Lặn ngắm san hô', 'Tour đảo'],
//   },
//   {
//     id: 4,
//     image: 'https://picsum.photos/800/600?random=23',
//     title: 'Sapa',
//     location: 'Lào Cai, Việt Nam',
//     description:
//       'Thị trấn miền núi nổi tiếng với ruộng bậc thang, bản làng dân tộc thiểu số và cảnh quan hùng vĩ.',
//     rating: 4.6,
//     activities: ['Trekking', 'Homestay', 'Thăm bản'],
//   },
//   {
//     id: 5,
//     image: 'https://picsum.photos/800/600?random=24',
//     title: 'Đà Lạt',
//     location: 'Lâm Đồng, Việt Nam',
//     description:
//       'Thành phố ngàn hoa với khí hậu mát mẻ quanh năm, đồi thông, hồ nước và kiến trúc Pháp cổ điển.',
//     rating: 4.8,
//     activities: ['Vườn hoa', 'Chèo thuyền', 'Cắm trại'],
//   },
//   {
//     id: 6,
//     image: 'https://picsum.photos/800/600?random=25',
//     title: 'Ninh Bình',
//     location: 'Ninh Bình, Việt Nam',
//     description:
//       'Được mệnh danh là "Hạ Long trên cạn" với những danh lam thắng cảnh nổi tiếng như Tam Cốc - Bích Động, Tràng An.',
//     rating: 4.7,
//     activities: ['Đi thuyền', 'Leo núi', 'Khám phá đền'],
//   },
// ];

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
    href: '/ve-may-bay?q=SGN.HAN'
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
    href: '/ve-may-bay?q=SGN.HPH'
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
    href: '/ve-may-bay?q=HAN.PQC'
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
    href: '/ve-may-bay?q=SGN.DAD'
  },
];

// Create an animated location icon component
// const AnimatedLocationIcon = () => {
//   return (
//     <div className="relative w-24 h-24 flex items-center justify-center">
//       {/* Pulsing circle background */}
//       <motion.div
//         className="absolute w-16 h-16 bg-blue-100 rounded-full"
//         animate={{
//           scale: [1, 1.2, 1],
//           opacity: [0.7, 0.5, 0.7],
//         }}
//         transition={{
//           duration: 2,
//           repeat: Infinity,
//           ease: 'easeInOut',
//         }}
//       />

//       {/* Smaller pulsing circle */}
//       <motion.div
//         className="absolute w-12 h-12 bg-blue-200 rounded-full"
//         animate={{
//           scale: [1, 1.3, 1],
//           opacity: [0.5, 0.8, 0.5],
//         }}
//         transition={{
//           duration: 2.5,
//           repeat: Infinity,
//           ease: 'easeInOut',
//           delay: 0.3,
//         }}
//       />

//       {/* Globe icon with rotation */}
//       <motion.div
//         className="relative z-10"
//         animate={{ rotate: [0, 10, -10, 0] }}
//         transition={{
//           duration: 4,
//           repeat: Infinity,
//           ease: 'easeInOut',
//         }}
//       >
//         <GlobeAsiaAustraliaIcon className="h-10 w-10 text-blue-600" />
//       </motion.div>

//       {/* Bouncing pin */}
//       <motion.div
//         className="absolute bottom-2 right-2"
//         animate={{ y: [0, -5, 0] }}
//         transition={{
//           duration: 1.5,
//           repeat: Infinity,
//           ease: 'easeInOut',
//         }}
//       >
//         <MapPinIcon className="h-8 w-8 text-red-500" />
//       </motion.div>
//     </div>
//   );
// };

// const DestinationCard = ({
//   destination,
//   index,
// }: {
//   destination: DestinationCardData;
//   index: number;
// }) => {
//   return (
//     <BaseCard
//       id={destination.id}
//       image={destination.image}
//       title={destination.title}
//       description={destination.description}
//       index={index}
//       actionLink=""
//       actionText=""
//       cardHeight="h-[420px] sm:h-[480px] lg:h-[500px]"
//     >
//       {/* Featured badge */}
//       {destination.featured && <FeatureBadge />}

//       {/* Location info */}
//       <BottomImageBar>
//         <IconContent
//           icon={<MapPinIcon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />}
//           text={destination.location}
//         />
//       </BottomImageBar>

//       <ContentRow
//         fixedHeight="min-h-[1.5rem] sm:min-h-[1.75rem]"
//         className="mb-2"
//       >
//         <RatingDisplay rating={destination.rating} />
//       </ContentRow>

//       {/* Activities with improved overflow handling */}
//       <ContentRow className="mb-3">
//         <TagsRow
//           tags={destination.activities}
//           maxTags={3}
//           className="flex-wrap"
//         />
//       </ContentRow>

//       {/* Button with proper spacing for all screen sizes */}
//       <ContentRow className="mt-auto pb-2 sm:pb-3 lg:pb-4">
//         <Button
//           variant="primary"
//           href={`/tour-du-lich`}
//           className="w-full text-center justify-center text-xs sm:text-sm py-1.5 sm:py-2 lg:py-2.5"
//         >
//           Khám phá ngay
//         </Button>
//       </ContentRow>
//     </BaseCard>
//   );
// };

const VNDestinationsSection: React.FC<VNDestinationsSectionProps> = ({ content }) => {
  const SIZE_FIXED = 650; // Fixed size for the map
  // Calculate arrow paths on component mount and window resize
  // const [arrowPaths, setArrowPaths] = React.useState<Record<string, string>>(
  //   {},
  // );
  const [isMapVisible, setIsMapVisible] = React.useState(true);
  const [mapInView, setMapInView] = React.useState(false);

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

      const pathsObj: Record<string, string> = {};

      topDestinations.forEach(dest => {
        // Get responsive container dimensions
        const container = document.querySelector('.container');
        if (!container) return;

        const containerRect = container.getBoundingClientRect();
        const mapCenter = containerRect.width / 2;

        // Calculate dot exact center position and radius
        const dotX = parseInt(dest.mapPosition.left.replace('%', ''));
        const dotY = parseInt(dest.mapPosition.top.replace('%', ''));
        const dotCenterX = mapCenter - SIZE_FIXED / 2 + (dotX * SIZE_FIXED) / 100;
        const dotCenterY = (dotY * SIZE_FIXED) / 100;

        // Card position based on its location
        let cardX, cardY;
        const cardWidth = 256; // Width of destination card (w-64)

        switch (dest.boxPosition) {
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
        if (
          dest.boxPosition === 'top-left' ||
          dest.boxPosition === 'bottom-left'
        ) {
          dotRadius = 22; // Larger value to stop the arrow earlier
        }

        // Calculate the angle to determine where the arrow should stop at the dot's edge
        const angle = Math.atan2(dotCenterY - cardY, dotCenterX - cardX);
        const stopX = dotCenterX - Math.cos(angle) * dotRadius;
        const stopY = dotCenterY - Math.sin(angle) * dotRadius;

        // Create SVG path from card to dot's edge (not center)
        pathsObj[dest.id] = `M${cardX},${cardY} L${stopX},${stopY}`;
      });

      // setArrowPaths(pathsObj);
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
              </div>

              {/* SVG layer for connection arrows with restored animations */}
              {/* Temporarily commented out
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ pointerEvents: 'none' }}
              >
                {topDestinations.map((destination, index) => {
                  const pathColor = destination.color.replace('bg-', '');
                  const strokeColor =
                    {
                      'red-500': '#ef4444',
                      'blue-500': '#3b82f6',
                      'green-500': '#22c55e',
                      'yellow-500': '#eab308',
                    }[pathColor] || '#3b82f6';

                  // No lines visible during any hover
                  const anyHovered = hoveredDestination !== null;

                  return (
                    <motion.path
                      key={destination.id}
                      d={arrowPaths[destination.id] || ''}
                      stroke={strokeColor}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      fill="none"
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
                    />
                  );
                })}
              </svg>
              */}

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
