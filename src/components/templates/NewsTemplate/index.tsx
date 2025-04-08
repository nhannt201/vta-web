import React, { useState, useEffect, useRef } from "react";
import { NewsContentItem } from "@/types/content";
import MainLayout from "@/components/layouts/MainLayout";
import { newsItems } from "@/data/mock/news";
import EmailSubscription from "./EmailSubscription";
import NewsByCategorySection from "./NewsByCategorySection";
import PageHeader from "./PageHeader";
import MobileHotNewsCarousel from "./MobileHotNewsCarousel";
import MobileHotNewsCompactRow from "./MobileHotNewsCompactRow";
import useModalStore from "@/store/useModalStore";
import MobileNewsBottomNav from "@/components/molecules/MobileNewsBottomNav";
import HorizontalCategoryNav from "./HorizontalCategoryNav";
import ModernHotNewsSection from "./ModernHotNewsSection";

const NewsTemplate: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Tin hot");
  const [isMobileView, setIsMobileView] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const setButtonsPosition = useModalStore((state) => state.setButtonsPosition);

  // Filter hot news articles
  const hotNews = newsItems.filter((item) => item.isHot === true).sort((a, b) =>
    (b.viewCount || 0) - (a.viewCount || 0)
  );

  // Check for mobile/tablet view and manage FixedActionButtons visibility
  useEffect(() => {
    const checkViewport = () => {
      const mobileWidth = window.innerWidth <= 768;
      const tabletWidth = window.innerWidth <= 1024;
      
      setIsMobileView(mobileWidth);
      setIsTablet(tabletWidth);
      
      if (tabletWidth) {
        // Hide fixed buttons on tablet and mobile
        setButtonsPosition("top");
        useModalStore.getState().setShowFixedButtons(false);
      } else {
        // Show fixed buttons on desktop (>1024px)
        setButtonsPosition("bottom");
        useModalStore.getState().setShowFixedButtons(true);
      }
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => {
      window.removeEventListener("resize", checkViewport);
      // Reset to default state on unmount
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
  const allCategories = ["Tin hot", ...Object.keys(newsByCategory)];

  // Scroll to category section when clicking on navigation
  const scrollToCategory = (category: string) => {
    if (category === "Tin hot") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = categoryRefs.current[category];
    if (element) {
      const offset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  // Handle scroll to update active category
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      // Check if we're at the top of the page
      if (scrollPosition < 300) {
        setActiveCategory("Tin hot");
        return;
      }

      // Find which category section is currently visible
      let currentCategory = "Tin hot";
      Object.entries(categoryRefs.current).forEach(([category, element]) => {
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          if (top < 150 && bottom > 0) {
            currentCategory = category;
          }
        }
      });

      setActiveCategory(currentCategory);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <MainLayout>
      {/* Page Header with SEO-optimized hidden content */}
      <PageHeader />
      
      {/* Horizontal category navigation - sticky below header and hidden on mobile*/}
      <HorizontalCategoryNav 
        categories={allCategories}
        activeCategory={activeCategory}
        onCategoryClick={(category) => {
          setActiveCategory(category);
          scrollToCategory(category);
        }}
      />

      <div className="container mx-auto px-0 md:px-8 lg:px-12 pb-12">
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

        {/* Desktop/Tablet Hot News Section with modern magazine layout */}
        {!isMobileView && hotNews.length > 0 && (
          <ModernHotNewsSection hotNews={hotNews} />
        )}

        {/* Email Subscription */}
        <div className="my-10">
          <EmailSubscription />
        </div>

        {/* News Sections By Category */}
        {Object.entries(newsByCategory).map(([category, news]) => (
          <div
            key={category}
            ref={(el: HTMLDivElement | null) => {
              categoryRefs.current[category] = el;
            }}
            className="scroll-mt-24"
            id={`category-${category}`}
          >
            <NewsByCategorySection category={category} news={news} />
          </div>
        ))}
      </div>

      {/* Mobile Bottom Navigation */}
      {isTablet && (
        <MobileNewsBottomNav 
          categories={Object.keys(newsByCategory)}
          activeCategory={activeCategory}
          onCategoryChange={(category) => {
            setActiveCategory(category);
            scrollToCategory(category);
          }}
        />
      )}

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
