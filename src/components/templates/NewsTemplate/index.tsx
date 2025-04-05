import React, { useState, useEffect, useRef } from "react";
import { NewsContentItem } from "@/types/content";
import MainLayout from "@/components/layouts/MainLayout";
import { newsItems } from "@/data/mock/news";
import CategorySidebar from "./CategorySidebar";
import FeaturedArticle from "./FeaturedArticle";
import EmailSubscription from "./EmailSubscription";
import NewsByCategorySection from "./NewsByCategorySection";
import PageHeader from "./PageHeader";

const NewsTemplate: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [isMobileView, setIsMobileView] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const contentRef = useRef<HTMLDivElement>(null);
  const mobileCategoryRefs = useRef<Record<string, HTMLButtonElement | null>>(
    {}
  );
  const mobileCategoryContainerRef = useRef<HTMLDivElement | null>(null);

  // Check for mobile view
  useEffect(() => {
    const checkViewport = () => {
      setIsMobileView(window.innerWidth <= 1024);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Calculate content height for sticky sidebar
  useEffect(() => {
    const updateContentHeight = () => {
      if (contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
      }
    };

    updateContentHeight();
    // Update after images and content are fully loaded
    window.addEventListener("load", updateContentHeight);
    const resizeObserver = new ResizeObserver(updateContentHeight);

    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    }

    return () => {
      window.removeEventListener("load", updateContentHeight);
      resizeObserver.disconnect();
    };
  }, []);

  // Auto-scroll mobile category into view when active category changes
  useEffect(() => {
    if (
      isMobileView &&
      mobileCategoryRefs.current[activeCategory] &&
      mobileCategoryContainerRef.current
    ) {
      const container = mobileCategoryContainerRef.current;
      const activeButton = mobileCategoryRefs.current[activeCategory];

      if (container && activeButton) {
        const containerRect = container.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();

        // Calculate the scroll position to center the active category button
        const scrollLeft =
          activeButton.offsetLeft -
          containerRect.width / 2 +
          buttonRect.width / 2;

        // Smooth scroll to the position
        container.scrollTo({
          left: scrollLeft,
          behavior: "smooth",
        });
      }
    }
  }, [activeCategory, isMobileView]);

  // Group news by category
  const newsByCategory: Record<string, NewsContentItem[]> = {};
  newsItems.forEach((item) => {
    if (!newsByCategory[item.category]) {
      newsByCategory[item.category] = [];
    }
    newsByCategory[item.category].push(item);
  });

  // All unique categories
  const allCategories = ["Tất cả", ...Object.keys(newsByCategory)];

  // Filter news by active category for featured article
  const filteredNews =
    activeCategory === "Tất cả"
      ? newsItems
      : newsItems.filter((item) => item.category === activeCategory);

  const featuredNews = filteredNews.length > 0 ? filteredNews[0] : null;

  // Scroll to category section when clicking on sidebar
  const scrollToCategory = (category: string) => {
    if (category === "Tất cả") {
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
        setActiveCategory("Tất cả");
        return;
      }

      // Find which category section is currently visible
      let currentCategory = "Tất cả";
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
  }, []);

  return (
    <MainLayout>
      <div className="pt-4 sm:pt-6 md:pt-8 pb-12">
        <div className="container mx-auto px-4">
          {/* Page Header moved outside grid for better SEO - will be first in the HTML order */}
          <div className="mb-6">
            <PageHeader />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main content area with article content - rendered first for SEO */}
            <div className="lg:col-span-9 lg:order-2" ref={contentRef}>
              {/* Mobile Category selector - sticky and full-width */}
              {isMobileView && (
                <div className="lg:hidden sticky top-16 md:top-20 z-30 bg-white pb-2 pt-3 border-b border-gray-100 mb-6 w-full left-0 right-0">
                  <div
                    className="overflow-x-auto hide-scrollbar"
                    ref={mobileCategoryContainerRef}
                  >
                    <div className="flex space-x-2 min-w-max pb-1">
                      {allCategories.map((category) => (
                        <button
                          key={category}
                          ref={(el) => {
                            mobileCategoryRefs.current[category] = el;
                          }}
                          onClick={() => {
                            setActiveCategory(category);
                            scrollToCategory(category);
                          }}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                            activeCategory === category
                              ? "bg-blue-600 text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Featured Article */}
              {featuredNews && (
                <div className="mb-8 sm:mb-10">
                  <FeaturedArticle article={featuredNews} />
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
      `}</style>
    </MainLayout>
  );
};

export default NewsTemplate;
