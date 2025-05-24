'use client';
import React, { useState, useEffect, useRef } from 'react';
import MainLayout from '@/components/layouts/MainLayout';
import EmailSubscription from '../../organisms/EmailSubscription';
import NewsByCategorySection from './NewsByCategorySection';
import PageHeader from './PageHeader';
import HorizontalCategoryNav from './HorizontalCategoryNav';
import useModalStore from '@/store/useModalStore';
import MobileHotNewsCarousel from './MobileHotNewsCarousel';
import MobileHotNewsCompactRow from './MobileHotNewsCompactRow';
import MobileNewsBottomNav from './MobileNewsBottomNav';
import ModernHotNewsSection from './ModernHotNewsSection';
import { NewsHomePageData } from '@/types/news';
import { Link } from 'lucide-react';

interface NewsTemplateProps {
  newsData: NewsHomePageData;
}

const NewsTemplate: React.FC<NewsTemplateProps> = ({ newsData }) => {
  // Extract data from newsData
  const { categories, hotNews } = newsData;

  // Check if there are no news articles or categories
  const noNewsContent = categories.length === 0 && hotNews.length === 0;

  // Create category objects array for navigation (with "Tin hot" as first item only if there are hot news)
  const allCategories = [
    ...(hotNews.length > 0 ? [{ name: 'Tin hot', color: null }] : []), // Special category with red color, only if hot news exists
    ...categories.map(cat => ({
      name: cat.category.name,
      color: cat.category.color,
    })),
  ];

  // Extract just the category names for components that need simple strings
  const allCategoryNames = allCategories.map(cat => cat.name);

  // Set default active category based on whether hot news exists
  const [activeCategory, setActiveCategory] = useState(
    hotNews.length > 0 ? 'Tin hot' : allCategoryNames[0] || ''
  );
  const [isMobileView, setIsMobileView] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const setButtonsPosition = useModalStore(state => state.setButtonsPosition);

  // Check for mobile/tablet view and manage FixedActionButtons visibility
  useEffect(() => {
    const checkViewport = () => {
      const mobileWidth = window.innerWidth <= 768;
      const tabletWidth = window.innerWidth <= 1024;

      setIsMobileView(mobileWidth);
      setIsTablet(tabletWidth);

      if (tabletWidth) {
        // Hide fixed buttons on tablet and mobile
        setButtonsPosition('top');
        useModalStore.getState().setShowFixedButtons(false);
      } else {
        // Show fixed buttons on desktop (>1024px)
        setButtonsPosition('bottom');
        // Only show fixed buttons if there's content
        useModalStore.getState().setShowFixedButtons(!noNewsContent);
      }
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => {
      window.removeEventListener('resize', checkViewport);
      // Reset to default state on unmount
      useModalStore.getState().setShowFixedButtons(true);
    };
  }, [setButtonsPosition, noNewsContent]);

  // Scroll to category section when clicking on navigation
  const scrollToCategory = (category: string) => {
    if (category === 'Tin hot') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = categoryRefs.current[category];
    if (element) {
      const offset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  // Handle scroll to update active category
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      // Check if we're at the top of the page and hot news exists
      if (scrollPosition < 300 && hotNews.length > 0) {
        setActiveCategory('Tin hot');
        return;
      }

      // Find which category section is currently visible
      let currentCategory = hotNews.length > 0 ? 'Tin hot' : allCategoryNames[0] || '';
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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hotNews.length, allCategoryNames]);

  return (
    <MainLayout>
      {/* Page Header with SEO-optimized hidden content */}
      <PageHeader />      {/* Display message when no news content is available */}
      {noNewsContent ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center my-4 sm:my-8 bg-gray-50 rounded-lg border border-gray-100 animate-fadeIn mx-3 sm:mx-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 sm:h-20 sm:w-20 text-gray-300 mb-4 sm:mb-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
            />
          </svg>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-700 mb-2 sm:mb-3">Chưa có bài viết</h2>
          <p className="text-gray-500 max-w-lg mb-6 sm:mb-8 text-sm sm:text-base md:text-lg">
            Hiện tại chưa có bài viết hoặc danh mục tin tức nào. Chúng tôi sẽ cập nhật thông tin mới nhất trong thời gian sớm nhất.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full sm:w-auto">
            <Link href="/" className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 border border-transparent text-sm sm:text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 w-full sm:w-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Về trang chủ
            </Link>

          </div>
        </div>
      ) : (
        <>
          {/* Horizontal category navigation - hidden on mobile*/}
          <HorizontalCategoryNav
            categories={allCategories}
            activeCategory={activeCategory}
            onCategoryClick={category => {
              setActiveCategory(category);
              scrollToCategory(category);
            }}
          />

          {/* Mobile version - Featured Hot News Carousel - only shown if hot news exists */}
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

          {/* Desktop/Tablet Hot News Section with modern magazine layout - only shown if hot news exists */}
          {!isMobileView && hotNews.length > 0 && (
            <ModernHotNewsSection hotNews={hotNews} />
          )}

          {/* Email Subscription */}
          <div className="my-10">
            <EmailSubscription />
          </div>

          {/* News Sections By Category */}
          {categories.map(({ category, articles }) => (
            <div
              key={category.id}
              ref={(el: HTMLDivElement | null) => {
                categoryRefs.current[category.name] = el;
              }}
              className="scroll-mt-24"
              id={`danh-muc-${category.slug}`}
            >
              <NewsByCategorySection category={category} news={articles} />
            </div>
          ))}

          {/* Mobile Bottom Navigation */}
          {isTablet && (
            <MobileNewsBottomNav
              categories={allCategoryNames.slice(1)}
              activeCategory={activeCategory}
              onCategoryChange={category => {
                setActiveCategory(category);
                scrollToCategory(category);
              }}
              categoryColors={Object.fromEntries(
                categories.map(cat => [cat.category.name, cat.category.color]),
              )}
            />
          )}
        </>
      )}
    </MainLayout>
  );
};

export default NewsTemplate;
