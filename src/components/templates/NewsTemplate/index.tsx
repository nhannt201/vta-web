import React, { useState, useEffect, useRef } from "react";
import { NewsContentItem } from "@/types/content";
import MainLayout from "@/components/layouts/MainLayout";
import { newsItems } from "@/data/mock/news";
import CategorySidebar from "./CategorySidebar";
import EmailSubscription from "./EmailSubscription";
import NewsByCategorySection from "./NewsByCategorySection";
import PageHeader from "./PageHeader";
import HotNewsSection from "./HotNewsSection";
import MobileHotNewsCarousel from "./MobileHotNewsCarousel";
import MobileHotNewsCompactRow from "./MobileHotNewsCompactRow";
import useModalStore from "@/store/useModalStore";
import MobileNewsBottomNav from "@/components/molecules/MobileNewsBottomNav";

const NewsTemplate: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Tin hot"); // Changed default from "Tất cả" to "Tin hot"
  const [isMobileView, setIsMobileView] = useState(false);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const contentRef = useRef<HTMLDivElement>(null);
  const setButtonsPosition = useModalStore((state) => state.setButtonsPosition);

  // Filter hot news articles
  const hotNews = newsItems.filter((item) => item.isHot === true).sort((a, b) =>
    (b.viewCount || 0) - (a.viewCount || 0)
  );

  // Check for mobile view and manage FixedActionButtons visibility
  useEffect(() => {
    const checkViewport = () => {
      const isMobile = window.innerWidth <= 768; // Breakpoint cho mobile view
      const isTablet = window.innerWidth <= 1024; // Breakpoint cho tablet view
      
      setIsMobileView(isMobile);
      
      if (isTablet) {
        // Ẩn fixed buttons trên tablet và mobile
        setButtonsPosition("top");
        useModalStore.getState().setShowFixedButtons(false);
      } else {
        // Hiện fixed buttons trên desktop (>1024px)
        setButtonsPosition("bottom");
        useModalStore.getState().setShowFixedButtons(true);
      }
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => {
      window.removeEventListener("resize", checkViewport);
      // Reset về trạng thái mặc định khi unmount
      useModalStore.getState().setShowFixedButtons(true);
    };
  }, [setButtonsPosition]);

  // Group news by category
  const newsByCategory: Record<string, NewsContentItem[]> = {};
  newsItems.forEach((item) => {
    if (!newsByCategory[item.category]) {
      newsByCategory[item.category] = [];
    }
    newsByCategory[item.category].push(item);
  });

  // All unique categories
  const allCategories = [ "Tin hot", ...Object.keys(newsByCategory)];

  // Filter news by active category
  const getFilteredNews = () => {
    if (activeCategory === "Tin hot") return hotNews;
    return newsItems.filter((item) => item.category === activeCategory);
  };

  const filteredNews = getFilteredNews();
  const featuredNews = filteredNews.length > 0 ? filteredNews[0] : null;

  // Scroll to category section when clicking on sidebar
  const scrollToCategory = (category: string) => {
    if ( category === "Tin hot" ) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = categoryRefs.current[category];
    if (element) {
      const offset = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  // Handle scroll to update active category
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      // Check if we're at the top of the page
      if (scrollPosition < 300) {
        if (activeCategory === "Tin hot" ) {
          // Keep hot or new articles selected if that's what was chosen
          return;
        }
        return;
      }

      // Find which category section is currently visible
      let currentCategory = "Tin hot";
      Object.entries(categoryRefs.current).forEach(([category, element]) => {
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          if (top < 200 && bottom > 0) {
            currentCategory = category;
          }
        }
      });

      setActiveCategory(currentCategory);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeCategory]);

  return (
    <MainLayout>
      <div className="pt-4 sm:pt-6 md:pt-8 pb-12">
        <div className="container mx-auto px-4">
          {/* Page Header with SEO-optimized hidden content */}
          
            <PageHeader />
          

          {/* Mobile version - Featured Hot News Carousel */}
          {isMobileView && hotNews.length > 0 && (
            <>
              {/* Main hot news carousel with featured article */}
              <MobileHotNewsCarousel hotNews={hotNews.slice(0, 1)} />
              
              {/* Compact row for secondary hot news */}
              {hotNews.length > 1 && (
                <MobileHotNewsCompactRow hotNews={hotNews.slice(1)} />
              )}
            </>
          )}


          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main content area with article content - rendered first for SEO */}
            <div className="lg:col-span-9 lg:order-2" ref={contentRef}>
              {/* Hot News Section - Desktop version (hidden on mobile) */}
              {!isMobileView && hotNews.length > 0  && (
                <div className="mb-8">
                  <HotNewsSection hotNews={hotNews} />
                </div>
              )}


    
              {/* Email Subscription */}
              <div className="mb-8 sm:mb-10">
                <EmailSubscription />
              </div>

              {/* News Sections By Category */}
              {Object.entries(newsByCategory).map(([category, news]) => (
                <div
                  key={category}
                  ref={(el: HTMLDivElement | null) => {
                    categoryRefs.current[category] = el;
                  }}
                  className="mb-10 scroll-mt-24"
                  id={`category-${category}`}
                >
                  <NewsByCategorySection category={category} news={news} />
                </div>
              ))}
            </div>

            {/* Left sidebar with category navigation - hidden on mobile and visually shown on the left */}
            <div className="hidden lg:block lg:col-span-3 lg:order-1">
              <div className="sticky top-24">
                <CategorySidebar
                  categories={allCategories}
                  activeCategory={activeCategory}
                  onCategoryClick={(category: string) => {
                    setActiveCategory(category);
                    scrollToCategory(category);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation - updated with new layout */}
      <MobileNewsBottomNav 
        categories={Object.keys(newsByCategory)}
        activeCategory={activeCategory}
        onCategoryChange={(category) => {
          setActiveCategory(category);
          scrollToCategory(category);
        }}
      />

      {/* Add animations and scrollbar styles */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
        
        /* Add bottom padding to accommodate the mobile navigation */
        @media (max-width: 1024px) {
          body {
            padding-bottom: 4rem;
          }
        }
      `}</style>
    </MainLayout>
  );
};

export default NewsTemplate;
