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

interface NewsTemplateProps {
  newsData: NewsHomePageData;
}

const NewsTemplate: React.FC<NewsTemplateProps> = ({ newsData }) => {
  // Extract data from newsData
  const { categories, hotNews } = newsData;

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
        useModalStore.getState().setShowFixedButtons(true);
      }
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => {
      window.removeEventListener('resize', checkViewport);
      // Reset to default state on unmount
      useModalStore.getState().setShowFixedButtons(true);
    };
  }, [setButtonsPosition]);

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
      <PageHeader />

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
          id={`category-${category.slug}`}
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
    </MainLayout>
  );
};

export default NewsTemplate;
