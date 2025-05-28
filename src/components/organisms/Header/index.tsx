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
import { HeaderConfig } from '@/types/siteConfig';

interface HeaderProps {
  headerConfig?: HeaderConfig;
}

const Header: React.FC<HeaderProps> = ({ headerConfig }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileView, setIsMobileView] = useState(false);
  const [isTabletView, setIsTabletView] = useState(false);
  const [isShortScreen, setIsShortScreen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const pathname = usePathname();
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

  // Close all modals function
  const closeAllModals = () => {
    setIsMobileMenuOpen(false);
    setIsSearchModalOpen(false);
  };

  // Get search button size classes based on screen height
  const getSearchButtonClasses = () => {
    if (isShortScreen) {
      return {
        input:
          'h-6 sm:h-7 text-[10px] sm:text-xs px-2 sm:px-3 w-28 xl:w-40 lg:w-18 rounded-l-lg',
        button: 'h-6 sm:h-7 px-1 sm:px-2 rounded-r-lg',
        icon: 'h-3 w-3 sm:h-3.5 sm:w-3.5',
      };
    }
    return {
      input:
        'h-8 sm:h-9 text-xs sm:text-sm px-3 sm:px-4 w-36 xl:w-48 lg:w-20 rounded-l-lg',
      button: 'h-8 sm:h-9 px-1.5 sm:px-3 rounded-r-lg',
      icon: 'h-3.5 w-3.5 sm:h-4 sm:w-4',
    };
  };

  const searchClasses = getSearchButtonClasses();

  return (
    <>
      <header
        className={`w-full z-40 transition-all duration-300 bg-white header-container sticky top-0 lg:relative ${isScrolled ? 'shadow-sm' : ''
          }`}
      >
        <div className="mx-auto px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl">
          <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
            {/* Mobile menu button on the left */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 p-1.5 sm:p-2 rounded-md hover:bg-gray-100 hover:text-gray-900 lg:hidden flex-shrink-0"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              ) : (
                <Bars3Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              )}
            </button>

            {/* Logo in the center on mobile, on the left on desktop */}
            <div className="flex-shrink-0 lg:ml-0 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
              <Logo className="h-8 w-auto sm:h-9 md:h-10" />
            </div>

            {/* Desktop Navigation centered */}
            <div className="hidden lg:flex flex-grow justify-center">
              <DesktopNavigation currentPath={pathname} headerConfig={headerConfig} />
            </div>

            {/* Mobile search button and desktop search */}
            <div className="flex items-center flex-shrink-0">
              {/* Mobile search button */}
              {(isMobileView || isTabletView) && (
                <button
                  onClick={openSearchModal}
                  className="text-gray-700 p-1.5 sm:p-2 rounded-md hover:bg-gray-100 hover:text-gray-900"
                  aria-label="Open search"
                >
                  <MagnifyingGlassIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </button>
              )}

              {/* Only show desktop search on large screens */}
              {isClient && !isMobileView && !isTabletView && (
                <div className="flex items-center flex-shrink-0">
                  <form
                    ref={searchFormRef}
                    onSubmit={handleSearch}
                    className="relative flex items-stretch"
                  >
                    <input
                      type="text"
                      placeholder="Tìm kiếm..."
                      className={`bg-gray-100 border-gray-200 text-gray-800 placeholder-gray-500 border focus:ring-2 focus:ring-blue-500 focus:outline-none ${searchClasses.input}`}
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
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
        </div>

        {/* Mobile menu - fullscreen with animation from left to right */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 w-full h-full bg-white z-50 lg:hidden overflow-hidden"
            >
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
                <Logo className="h-8 w-auto sm:h-9" />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 sm:p-2 rounded-md hover:bg-gray-100 text-gray-700"
                  aria-label="Close menu"
                >
                  <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </div>
              <div className="overflow-y-auto h-[calc(100%-56px)]">
                <MobileNavigation
                  currentPath={pathname}
                  headerConfig={headerConfig}
                  closeMenu={closeAllModals} // Pass the closeAllModals function
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Bottom border separator */}
      <div className="h-[1.5px] bg-gray-200 w-full shadow-sm"></div>

      {/* Mobile search modal */}
      <MobileSearchModal
        isOpen={isSearchModalOpen}
        onClose={closeSearchModal}
      />
    </>
  );
};

export default Header;
