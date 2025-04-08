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
  const [isShortScreen, setIsShortScreen] = useState(false);
  const [isDesktopSearchVisible, setIsDesktopSearchVisible] = useState(true);
  const [searchVisible, setSearchVisible] = useState(true);
  const [mobileNavHeight, setMobileNavHeight] = useState(0);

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

    // Get header height, mobile nav height, and set screen size flags
    const updateDimensions = () => {
      const header = document.querySelector("header");
      const headerHeightValue = header ? header.offsetHeight : 0;
      setHeaderHeight(headerHeightValue);

      // Check for mobile nav height (only visible on mobile)
      const mobileNav = document.querySelector(
        ".fixed.bottom-0.left-0.right-0.bg-gray-900",
      );
      const mobileNavHeightValue = mobileNav ? mobileNav.clientHeight : 0;
      setMobileNavHeight(mobileNavHeightValue);

      // Set screen size flags
      setIsExtremelySmallScreen(window.innerWidth < 375);
      setIsSmallScreen(window.innerWidth < 640);
      setIsMediumScreen(window.innerWidth >= 640 && window.innerWidth < 1024);
      setIsShortScreen(window.innerHeight <= 660);

      // Determine if search form should be visible
      const shouldShowSearch = window.innerWidth >= 1024;
      setSearchVisible(shouldShowSearch);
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

  // Adjust text sizes for short screens
  const getTextSizeClasses = () => {
    if (isShortScreen) {
      return {
        title: "text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl",
        paragraph: "text-xs sm:text-sm lg:text-base",
        badgeText: "text-[10px] sm:text-xs",
        badgePadding: "px-2 py-0.5",
        statsText: "text-lg sm:text-xl",
        statsSubtext: "text-xs",
        statsPadding: "p-1.5 sm:p-2.5 lg:p-3",
      };
    }

    return {
      title: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl",
      paragraph: "text-sm sm:text-base lg:text-lg",
      badgeText: "text-xs sm:text-sm",
      badgePadding: "px-2 py-0.5 sm:px-4 sm:py-1",
      statsText: "text-xl sm:text-2xl lg:text-3xl",
      statsSubtext: "text-xs sm:text-sm",
      statsPadding: "p-2 sm:p-3 lg:p-4",
    };
  };

  const textSizes = getTextSizeClasses();

  // Handler to navigate to a specific banner when dot is clicked
  const goToBanner = (index: number) => {
    setCurrentBanner(index);
  };

  // Get dot position style based on screen size
  const getDotNavigationPosition = () => {
    if (isSmallScreen || isMediumScreen) {
      // Calculate position to avoid overlapping with MobileSearchFormNav
      const bottomPosition = mobileNavHeight + 12; // 12px additional margin
      return {
        bottom: `${bottomPosition}px`,
        left: 0,
        right: 0,
      };
    }

    // Desktop position remains the same (centered at bottom)
    return {
      bottom: "72px", // 18rem = 72px
      left: 0,
      right: 0,
    };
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

        {/* Banner Navigation Dots - Only visible on large screens (>1024px) */}
        <div
          className="absolute z-[5] hidden xl:flex justify-center items-center pointer-events-auto"
          style={getDotNavigationPosition()}
        >
          <div className="px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 inline-flex space-x-3 pointer-events-auto">
            {bannerData.map((_, index) => (
              <button
                key={index}
                onClick={() => goToBanner(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  currentBanner === index
                    ? "bg-blue-500 scale-125"
                    : "bg-white/60 hover:bg-white/80"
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
          {isSmallScreen || isMediumScreen ? (
            // Small/Medium screen layout - Enhanced version with better text scaling
            <div className="flex flex-col justify-center items-center h-full">
              {isExtremelySmallScreen ? (
                // Extra small screen (<375px) - Show minimalist text
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-center w-full"
                >
                  <span
                    className={`inline-block mb-1 bg-blue-600 text-white ${textSizes.badgePadding} rounded-full ${textSizes.badgeText} font-medium`}
                  >
                    Vietnam Tickets
                  </span>
                  <Title
                    className={`text-white mb-1 ${
                      isShortScreen ? "text-base" : "text-lg"
                    } font-bold break-words hyphens-auto`}
                  >
                    {bannerData[currentBanner].title}
                  </Title>
                </motion.div>
              ) : (
                // Improved small/medium screen layout - More readable text and better spacing
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-center w-full px-2 md:px-8 max-w-2xl mx-auto"
                >
                  <span
                    className={`inline-block mb-2 ${
                      isShortScreen ? "mb-1" : "mb-3"
                    } bg-blue-600 text-white ${
                      textSizes.badgePadding
                    } rounded-full ${textSizes.badgeText} font-medium`}
                  >
                    Vietnam Tickets
                  </span>
                  <Title
                    className={`text-white ${isShortScreen ? "mb-1" : "mb-3"} ${
                      textSizes.title
                    } font-bold leading-tight`}
                  >
                    {bannerData[currentBanner].title}
                  </Title>
                  <Paragraph
                    className={`text-gray-200 ${
                      textSizes.paragraph
                    } max-w-lg mx-auto ${isShortScreen ? "mb-2" : "mb-4"}`}
                  >
                    {bannerData[currentBanner].subtitle}
                  </Paragraph>

                  {/* Stats boxes - modified for smaller screens with improved layout */}
                  <div
                    className={`flex justify-center flex-wrap ${
                      isShortScreen ? "gap-1 sm:gap-2" : "gap-2 sm:gap-3"
                    }`}
                  >
                    <motion.div
                      className={`bg-white/10 backdrop-blur-sm ${
                        isShortScreen ? "px-2 py-1.5" : "px-2.5 py-2"
                      } rounded-xl border border-white/10`}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div
                        className={`text-blue-300 ${textSizes.statsText} font-bold`}
                      >
                        500+
                      </div>
                      <div
                        className={`text-gray-300 ${textSizes.statsSubtext}`}
                      >
                        Điểm đến
                      </div>
                    </motion.div>

                    <motion.div
                      className={`bg-white/10 backdrop-blur-sm ${
                        isShortScreen ? "px-2 py-1.5" : "px-2.5 py-2"
                      } rounded-xl border border-white/10`}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div
                        className={`text-blue-300 ${textSizes.statsText} font-bold`}
                      >
                        150K+
                      </div>
                      <div
                        className={`text-gray-300 ${textSizes.statsSubtext}`}
                      >
                        Khách hàng
                      </div>
                    </motion.div>

                    <motion.div
                      className={`bg-white/10 backdrop-blur-sm ${
                        isShortScreen ? "px-2 py-1.5" : "px-2.5 py-2"
                      } rounded-xl border border-white/10`}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div
                        className={`text-blue-300 ${textSizes.statsText} font-bold`}
                      >
                        24/7
                      </div>
                      <div
                        className={`text-gray-300 ${textSizes.statsSubtext}`}
                      >
                        Hỗ trợ
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            // Desktop layout - Adapt based on whether search form should be shown
            <div
              className={`flex ${
                searchVisible
                  ? "lg:flex-row items-center gap-12"
                  : "flex-col items-center"
              }`}
            >
              {/* Text content - Wider when search form is hidden */}
              <div
                className={
                  searchVisible ? "lg:w-5/12" : "lg:w-8/12 text-center"
                }
              >
                <motion.div
                  key={currentBanner}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className={
                    searchVisible
                      ? "text-left relative"
                      : "text-center relative"
                  }
                >
                  <span
                    className={`inline-block ${
                      isShortScreen ? "mb-1 sm:mb-2" : "mb-2 sm:mb-4"
                    } bg-blue-600 text-white ${
                      textSizes.badgePadding
                    } rounded-full ${textSizes.badgeText} font-bold`}
                  >
                    Vietnam Tickets
                  </span>
                  <Title
                    className={`text-white ${
                      isShortScreen
                        ? "mb-1 sm:mb-2 lg:mb-3"
                        : "mb-2 sm:mb-4 lg:mb-6"
                    } ${textSizes.title} font-bold leading-tight ${
                      !searchVisible ? "max-w-4xl mx-auto" : ""
                    }`}
                  >
                    {bannerData[currentBanner].title}
                  </Title>
                  <Paragraph
                    className={`text-gray-200 ${
                      isShortScreen
                        ? "mb-2 sm:mb-3 lg:mb-4"
                        : "mb-4 sm:mb-6 lg:mb-8"
                    } ${textSizes.paragraph} ${
                      !searchVisible ? "max-w-2xl mx-auto" : ""
                    }`}
                  >
                    {bannerData[currentBanner].subtitle}
                  </Paragraph>

                  {/* Stats boxes */}
                  <div
                    className={`${
                      !searchVisible ? "justify-center" : ""
                    } flex-wrap ${
                      isShortScreen
                        ? "gap-1.5 sm:gap-2 lg:gap-3"
                        : "gap-3 sm:gap-4 lg:gap-6"
                    } ${
                      isShortScreen
                        ? "mb-2 sm:mb-3 lg:mb-4"
                        : "mb-4 sm:mb-6 lg:mb-10"
                    } ${
                      ((isMediumScreen && window.innerHeight < 800) ||
                        (isShortScreen && window.innerHeight < 600)) &&
                      searchVisible
                        ? "hidden"
                        : "flex"
                    }`}
                  >
                    <motion.div
                      className={`bg-white/10 backdrop-blur-sm ${textSizes.statsPadding} rounded-xl border border-white/10`}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div
                        className={`text-blue-300 ${textSizes.statsText} font-bold mb-0 sm:mb-1`}
                      >
                        500+
                      </div>
                      <div
                        className={`text-gray-300 ${textSizes.statsSubtext}`}
                      >
                        Điểm đến
                      </div>
                    </motion.div>

                    <motion.div
                      className={`bg-white/10 backdrop-blur-sm ${textSizes.statsPadding} rounded-xl border border-white/10`}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div
                        className={`text-blue-300 ${textSizes.statsText} font-bold mb-0 sm:mb-1`}
                      >
                        150K+
                      </div>
                      <div
                        className={`text-gray-300 ${textSizes.statsSubtext}`}
                      >
                        Khách hàng
                      </div>
                    </motion.div>

                    <motion.div
                      className={`bg-white/10 backdrop-blur-sm ${textSizes.statsPadding} rounded-xl border border-white/10`}
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div
                        className={`text-blue-300 ${textSizes.statsText} font-bold mb-0 sm:mb-1`}
                      >
                        24/7
                      </div>
                      <div
                        className={`text-gray-300 ${textSizes.statsSubtext}`}
                      >
                        Hỗ trợ
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Search form - only on desktop/tablet */}
              {isDesktopSearchVisible && searchVisible && (
                <div className="lg:w-6/12">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className={`bg-white/10 backdrop-blur-sm ${
                      isShortScreen ? "p-2 sm:p-3 lg:p-4" : "p-4 sm:p-5 lg:p-6"
                    } rounded-xl border border-white/10 shadow-lg relative`}
                    style={{ zIndex: 15 }}
                  >
                    <SearchForm />
                  </motion.div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile dots navigation - Only visible on extra large screens (>1024px) - Previously was visible on mobile */}
      {(isSmallScreen || isMediumScreen) && window.innerWidth > 1024 && (
        <div
          className="absolute z-[5] flex lg:hidden justify-center items-center pointer-events-auto"
          style={{
            bottom: `${mobileNavHeight + 12}px`, // Position above the MobileSearchFormNav with 12px margin
            left: 0,
            right: 0,
          }}
        >
          <div className="px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 inline-flex space-x-2 pointer-events-auto">
            {bannerData.map((_, index) => (
              <button
                key={index}
                onClick={() => goToBanner(index)}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentBanner === index
                    ? "bg-blue-500 scale-125"
                    : "bg-white/60 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
