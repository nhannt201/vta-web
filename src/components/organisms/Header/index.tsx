'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import Logo from '../../atoms/Logo';
import useModalStore from '@/store/useModalStore';
import MobileSearchModal from './MobileSearchModal';
import DesktopNavigation from './DesktopNavigation';
import MobileNavigation from './MobileNavigation';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isSearchHovered, setIsSearchHovered] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isTabletView, setIsTabletView] = useState(false);
  const [isShortScreen, setIsShortScreen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  // Get modal state to coordinate with FixedActionButtons
  const { setModalOpen } = useModalStore();

  // Check if we're on client-side and set initial view states
  useEffect(() => {
    setIsClient(true);

    // Initial check for mobile and tablet views
    const checkViewports = () => {
      setIsMobileView(window.innerWidth < 768);
      setIsTabletView(window.innerWidth >= 768 && window.innerWidth < 1024);
      setIsShortScreen(window.innerHeight <= 660);
    };

    checkViewports();

    const handleResize = () => {
      checkViewports();

      // Hide search form on resize if on mobile/tablet
      if (window.innerWidth < 1024) {
        setIsSearchVisible(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when user navigates to a new page
    setIsMobileMenuOpen(false);
    // Reset search visibility on navigation
    setIsSearchVisible(false);
    // Close search modal on navigation
    setIsSearchModalOpen(false);
  }, [pathname]);

  // Update modal state when mobile menu is opened/closed
  useEffect(() => {
    // When mobile menu is open, treat it like a modal is open
    // to hide action buttons
    setModalOpen(isMobileMenuOpen || isSearchModalOpen);

    // Clean up on component unmount
    return () => {
      setModalOpen(false);
    };
  }, [isMobileMenuOpen, isSearchModalOpen, setModalOpen]);

  const handleSearchMouseEnter = () => {
    setIsSearchHovered(true);
  };

  const handleSearchMouseLeave = () => {
    setIsSearchHovered(false);
  };

  const openSearchModal = () => {
    setIsSearchModalOpen(true);
  };

  const closeSearchModal = () => {
    setIsSearchModalOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/tim-kiem?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Determine if header should be transparent
  // Always show background on mobile/small screens, tablet screens, when search is active or hovered
  const isHeaderTransparent =
    isHomePage &&
    !isScrolled &&
    !isMobileView &&
    !isTabletView &&
    !isSearchVisible &&
    !isSearchHovered;

  // Get search button size classes based on screen height
  const getSearchButtonClasses = () => {
    if (isShortScreen) {
      return {
        input:
          'h-7 sm:h-8 text-[10px] sm:text-xs px-2 sm:px-3 w-32 xl:w-44 lg:w-20 rounded-l-lg',
        button: 'h-7 sm:h-8 px-1 sm:px-2 rounded-r-lg',
        icon: 'h-3 w-3 sm:h-4 sm:w-4',
      };
    }
    return {
      input:
        'h-9 sm:h-10 text-xs sm:text-sm px-3 sm:px-4 w-40 xl:w-56 lg:w-24 rounded-l-lg',
      button: 'h-9 sm:h-10 px-1.5 sm:px-3 rounded-r-lg',
      icon: 'h-3.5 w-3.5 sm:h-5 sm:w-5',
    };
  };

  const searchClasses = getSearchButtonClasses();

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isHeaderTransparent ? 'bg-transparent' : 'bg-gray-900 shadow-lg'
      }`}
    >
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Mobile menu button - Moved to the left side */}
          <div className="flex items-center lg:hidden">
            <button
              className="text-white p-1.5 sm:p-2 rounded-md hover:bg-gray-800"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              ) : (
                <Bars3Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              )}
            </button>
          </div>

          {/* Logo in the center on mobile, on the left on desktop */}
          <div className="flex-shrink-0 lg:ml-0 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <Logo variant="light" />
          </div>

          {/* Desktop Navigation centered */}
          <div className="hidden lg:flex flex-grow justify-center">
            <DesktopNavigation currentPath={pathname} />
          </div>

          {/* Mobile search button and desktop search */}
          <div className="flex items-center flex-shrink-0">
            {/* Mobile search button */}
            {(isMobileView || isTabletView) && (
              <button
                onClick={openSearchModal}
                className="text-white p-1.5 sm:p-2 rounded-md hover:bg-gray-800"
                aria-label="Open search"
              >
                <MagnifyingGlassIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            )}

            {/* Only show desktop search on large screens */}
            {isClient && !isMobileView && !isTabletView && (
              <div
                className="flex items-center flex-shrink-0"
                onMouseEnter={handleSearchMouseEnter}
                onMouseLeave={handleSearchMouseLeave}
              >
                <form
                  ref={searchFormRef}
                  onSubmit={handleSearch}
                  className="relative flex items-stretch"
                >
                  <input
                    type="text"
                    placeholder="Tìm kiếm..."
                    className={`bg-gray-800 border-none text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none ${searchClasses.input}`}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchVisible(true)}
                    onBlur={() => !searchQuery && setIsSearchVisible(false)}
                  />
                  <button
                    type="submit"
                    className={`cursor-pointer bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center search-button ${searchClasses.button}`}
                  >
                    <MagnifyingGlassIcon className={searchClasses.icon} />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu with improved styling */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gray-800 rounded-xl mt-2 mb-4 overflow-hidden shadow-xl"
            >
              <MobileNavigation currentPath={pathname} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Search Modal */}
      <MobileSearchModal
        isOpen={isSearchModalOpen}
        onClose={closeSearchModal}
      />
    </header>
  );
};

export default Header;
