"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Title, Paragraph } from "../../atoms/Typography";
import SearchForm from "../../molecules/SearchForm";

// Banner data for the carousel with picsum.photos mock images
const bannerData = [
  {
    id: 1,
    image: "/images/herosection/banner1.jpeg",
    title: "Khám phá thế giới cùng Vietnam Tickets",
    subtitle: "Đặt vé máy bay, khách sạn và tour du lịch với giá tốt nhất.",
  },
  {
    id: 2,
    image: "/images/herosection/banner2.jpeg",
    title: "Điểm đến hấp dẫn đang chờ đón bạn",
    subtitle: "Những địa điểm du lịch tuyệt vời với mức giá không thể tốt hơn.",
  },
  {
    id: 3,
    image: "/images/herosection/banner3.jpeg",
    title: "An toàn và thoải mái trong mọi chuyến đi",
    subtitle: "Trải nghiệm dịch vụ đẳng cấp hàng đầu Việt Nam.",
  },
  {
    id: 4,
    image: "/images/herosection/banner4.webp",
    title: "Đồng hành cùng 150,000+ khách hàng",
    subtitle: "Chúng tôi luôn sẵn sàng phục vụ bạn mọi lúc, mọi nơi.",
  },
];

const HeroSection = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isMediumScreen, setIsMediumScreen] = useState(false);
  const [isExtremelySmallScreen, setIsExtremelySmallScreen] = useState(false);
  const [isDesktopSearchVisible, setIsDesktopSearchVisible] = useState(true);

  // Switch to next banner
  const nextBanner = () => {
    setCurrentBanner((prev) => (prev === bannerData.length - 1 ? 0 : prev + 1));
  };

  // Auto-advance banners and initialize
  useEffect(() => {
    setIsMounted(true);

    const interval = setInterval(() => {
      nextBanner();
    }, 7000);

    // Get header height and set screen size flags
    const updateDimensions = () => {
      const header = document.querySelector("header");
      const headerHeightValue = header ? header.offsetHeight : 0;
      setHeaderHeight(headerHeightValue);

      // Set screen size flags
      setIsExtremelySmallScreen(window.innerWidth < 375);
      setIsSmallScreen(window.innerWidth < 640);
      setIsMediumScreen(window.innerWidth >= 640 && window.innerWidth < 1024);
    };

    // Initial call and event listener
    if (typeof window !== "undefined") {
      updateDimensions();
      window.addEventListener("resize", updateDimensions);
    }

    return () => {
      clearInterval(interval);
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", updateDimensions);
      }
    };
  }, []);

  // Check screen size to determine visibility of desktop search form
  useEffect(() => {
    const checkScreenSize = () => {
      // On large screens (1024px+), show desktop search and hide mobile nav
      const isDesktop = window.innerWidth >= 1024;
      setIsDesktopSearchVisible(isDesktop);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // Determine section style based on screen size
  const getSectionStyle = () => {
    if (isSmallScreen || isMediumScreen) {
      return {
        height: `calc(100vh - ${headerHeight}px)`,
        marginTop: `${headerHeight}px`,
      };
    }
    return { height: "100vh" };
  };

  return (
    <section className="relative" style={getSectionStyle()}>
      {/* Banner Carousel */}
      <div className="relative w-full h-full">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentBanner}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 w-full h-full"
          >
            {isMounted && (
              <div className="relative h-full w-full">
                <Image
                  src={bannerData[currentBanner].image}
                  alt={bannerData[currentBanner].title}
                  fill
                  className="object-cover"
                  sizes="100vw" // Full width of viewport
                  priority
                  unoptimized // Add this for external images from picsum.photos
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Banner Navigation Dots - Centered at bottom, only visible on desktop */}
        <div className="absolute bottom-18 left-0 right-0 z-[15] hidden lg:flex justify-center items-center">
          <div className="px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 inline-flex space-x-3">
            {bannerData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentBanner === index
                    ? "bg-blue-500 scale-125"
                    : "bg-white/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="container mx-auto px-4">
          {isSmallScreen ? (
            // Small screen layout - Enhanced version with better text scaling
            <div className="flex flex-col justify-center items-center h-full">
              {isExtremelySmallScreen ? (
                // Extra small screen (<320px) - Show minimalist text
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-center w-full"
                >
                  <span className="inline-block mb-1 bg-blue-600 text-white px-1.5 py-0.5 rounded-full text-[10px] font-medium">
                    Vietnam Tickets
                  </span>
                  <Title className="text-white mb-1 text-lg font-bold break-words hyphens-auto">
                    {bannerData[currentBanner].title}
                  </Title>
                </motion.div>
              ) : (
                // Improved small screen layout (>320px) - More readable text and better spacing
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-center w-full px-2 md:px-8"
                >
                  <span className="inline-block mb-3 bg-blue-600 text-white px-2.5 py-0.5 rounded-full text-xs font-medium">
                    Vietnam Tickets
                  </span>
                  <Title className="text-white mb-3 text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
                    {bannerData[currentBanner].title}
                  </Title>
                  <Paragraph className="text-gray-200 text-sm sm:text-base max-w-md mx-auto mb-4">
                    {bannerData[currentBanner].subtitle}
                  </Paragraph>

                  {/* Stats boxes - modified for smaller screens with improved layout */}
                  <div className="flex justify-center flex-wrap gap-2 sm:gap-3">
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm px-2.5 py-2 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-300 text-lg sm:text-xl font-bold">
                        500+
                      </div>
                      <div className="text-gray-300 text-xs">Điểm đến</div>
                    </motion.div>

                    <motion.div
                      className="bg-white/10 backdrop-blur-sm px-2.5 py-2 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-300 text-lg sm:text-xl font-bold">
                        150K+
                      </div>
                      <div className="text-gray-300 text-xs">Khách hàng</div>
                    </motion.div>

                    <motion.div
                      className="bg-white/10 backdrop-blur-sm px-2.5 py-2 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-300 text-lg sm:text-xl font-bold">
                        24/7
                      </div>
                      <div className="text-gray-300 text-xs">Hỗ trợ</div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            // Medium to large screen layout - Keep existing layout with search form
            <div
              className={`flex flex-col ${
                isMediumScreen ? "gap-1" : "lg:flex-row items-center gap-12"
              }`}
            >
              {/* Text content */}
              <div className={isMediumScreen ? "w-full mb-2" : "lg:w-5/12"}>
                <motion.div
                  key={currentBanner}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-left relative"
                >
                  <span className="inline-block mb-2 sm:mb-4 bg-blue-600 text-white px-2 py-0.5 sm:px-4 sm:py-1 rounded-full text-xs sm:text-sm font-bold">
                    Vietnam Tickets
                  </span>
                  <Title className="text-white mb-2 sm:mb-4 lg:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                    {bannerData[currentBanner].title}
                  </Title>
                  <Paragraph className="text-gray-200 mb-4 sm:mb-6 lg:mb-8 text-sm sm:text-base lg:text-lg">
                    {bannerData[currentBanner].subtitle}
                  </Paragraph>

                  {/* Stats boxes - Hidden on small/medium screens with low height */}
                  <div
                    className={`flex-wrap gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-10 ${
                      isMediumScreen && window.innerHeight < 800
                        ? "hidden"
                        : "flex"
                    }`}
                  >
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 lg:p-4 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-300 text-xl sm:text-2xl lg:text-3xl font-bold mb-0 sm:mb-1">
                        500+
                      </div>
                      <div className="text-gray-300 text-xs sm:text-sm">
                        Điểm đến
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 lg:p-4 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-300 text-xl sm:text-2xl lg:text-3xl font-bold mb-0 sm:mb-1">
                        150K+
                      </div>
                      <div className="text-gray-300 text-xs sm:text-sm">
                        Khách hàng
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 lg:p-4 rounded-xl border border-white/10"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-blue-300 text-xl sm:text-2xl lg:text-3xl font-bold mb-0 sm:mb-1">
                        24/7
                      </div>
                      <div className="text-gray-300 text-xs sm:text-sm">
                        Hỗ trợ
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Search form - only on desktop/tablet */}
              {isDesktopSearchVisible && (
                <div className={isMediumScreen ? "w-full" : "lg:w-6/12"}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="bg-white/10 backdrop-blur-sm p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10 shadow-lg relative"
                    style={{ zIndex: 20 }}
                  >
                    <SearchForm />
                  </motion.div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
