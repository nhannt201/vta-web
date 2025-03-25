import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  ChevronDownIcon, 
  Bars3Icon, 
  XMarkIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import Logo from '../../atoms/Logo';
import { mainNavItems } from '@/config/site';

// Create a properly typed ref callback function
type RefCallback<T> = (instance: T | null) => void;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isSearchHovered, setIsSearchHovered] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isTabletView, setIsTabletView] = useState(false);
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const menuItemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isClient, setIsClient] = useState(false);
  
  // Check if we're on client-side and set initial view states
  useEffect(() => {
    setIsClient(true);
    
    // Initial check for mobile and tablet views
    const checkViewports = () => {
      setIsMobileView(window.innerWidth < 768);
      setIsTabletView(window.innerWidth >= 768 && window.innerWidth < 1024);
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
  }, [pathname]);

  const handleMouseEnter = (title: string) => {
    if (submenuTimeoutRef.current) {
      clearTimeout(submenuTimeoutRef.current);
      submenuTimeoutRef.current = null;
    }
    setActiveSubmenu(title);
  };

  const handleMouseLeave = () => {
    // Add a small delay before closing submenu to avoid accidental closing
    submenuTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 300);
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const toggleSearchVisibility = () => {
    setIsSearchVisible(!isSearchVisible);
    // Focus the search input when made visible
    if (!isSearchVisible) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };

  const handleSearchMouseEnter = () => {
    setIsSearchHovered(true);
  };

  const handleSearchMouseLeave = () => {
    setIsSearchHovered(false);
  };

  // Create a typed ref callback
  const createRefCallback = (title: string): RefCallback<HTMLLIElement> => {
    return (element) => {
      menuItemRefs.current[title] = element;
    };
  };

  // Calculate the number of columns for the submenu based on items
  const getSubmenuColumnCount = (submenu: typeof mainNavItems[0]['submenu']) => {
    if (!submenu) return 1;
    // On mobile, just 1 column
    if (isMobileView) return 1;
    // On tablet, max 2 columns
    if (isTabletView) return Math.min(submenu.length, 2);
    // On desktop, max 4 columns
    return Math.min(submenu.length, 4);
  };

  // Calculate submenu positioning to prevent overflow
  const getSubmenuPosition = (title: string) => {
    if (typeof window === 'undefined') return { left: 0 };
    
    const menuItem = menuItemRefs.current[title];
    if (!menuItem) return { left: 0 };

    const rect = menuItem.getBoundingClientRect();
    const menuItemCenter = rect.left + rect.width / 2;
    const viewportWidth = window.innerWidth;
    const submenu = mainNavItems.find(item => item.title === title)?.submenu;
    
    if (!submenu) return { left: 0 };
    
    const columns = getSubmenuColumnCount(submenu);
    const submenuWidth = Math.min(columns * 200, viewportWidth - 40); // 40px margin
    
    // Calculate initial position (centered under menu item)
    let left = menuItemCenter - submenuWidth / 2;
    
    // Adjust if the submenu would go off screen
    if (left < 20) {
      left = 20; // 20px from left edge
    } else if (left + submenuWidth > viewportWidth - 20) {
      left = viewportWidth - 20 - submenuWidth; // 20px from right edge
    }
    
    // Return the position relative to the menuItem
    return {
      left: left - rect.left,
      width: submenuWidth
    };
  };

  // Determine if header should be transparent
  // Always show background on mobile/small screens, when search is active or hovered
  const isHeaderTransparent = isHomePage && 
                            !isScrolled && 
                            !activeSubmenu && 
                            !isMobileView && 
                            !isSearchVisible && 
                            !isSearchHovered;

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isHeaderTransparent ? 'bg-transparent' : 'bg-gray-900 shadow-lg'
      }`}
    >
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo on the left */}
          <div className="flex-shrink-0">
            <Logo variant="light" />
          </div>
          
          {/* Desktop Navigation centered */}
          <div className="hidden lg:flex flex-grow justify-center">
            <nav>
              <ul className="flex space-x-1">
                {mainNavItems.map((item) => (
                  <li 
                    key={item.title} 
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.title)}
                    onMouseLeave={handleMouseLeave}
                    ref={createRefCallback(item.title)}
                  >
                    <Link 
                      href={item.href}
                      className={`px-2 xl:px-3 py-2 flex items-center text-sm font-medium rounded-md transition-colors relative ${
                        activeSubmenu === item.title
                          ? 'text-white' 
                          : 'text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      {item.title}
                      {item.submenu && (
                        <ChevronDownIcon className="h-4 w-4 ml-1" />
                      )}
                    </Link>
                    
                    {/* Dropdown Menu - Enhanced with animations and better positioning */}
                    <AnimatePresence>
                      {item.submenu && activeSubmenu === item.title && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.15 }}
                          className="absolute mt-2 bg-white rounded-lg shadow-xl py-4 z-40 overflow-hidden border border-gray-100"
                          style={getSubmenuPosition(item.title)}
                          onMouseEnter={() => handleMouseEnter(item.title)}
                          onMouseLeave={handleMouseLeave}
                        >
                          {/* Decorative arrow pointing to parent menu item */}
                          <div className="absolute top-0 left-6 transform -translate-y-full">
                            <div className="border-8 border-transparent border-b-white" />
                          </div>
                          
                          <div className="grid gap-2 sm:gap-4 p-2 sm:p-4" style={{ 
                            gridTemplateColumns: `repeat(${getSubmenuColumnCount(item.submenu)}, minmax(160px, 1fr))`
                          }}>
                            {item.submenu.map((submenu) => (
                              <div key={submenu.title} className="px-2">
                                <h4 className="text-sm font-bold text-gray-800 mb-2 pb-1 border-b border-gray-100">
                                  {submenu.title}
                                </h4>
                                <ul className="space-y-1">
                                  {submenu.items.map((subItem) => (
                                    <li key={subItem.title}>
                                      <Link
                                        href={subItem.href}
                                        className="block px-3 py-1.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors"
                                      >
                                        {subItem.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          {/* Search and mobile menu buttons on the right */}
          <div 
            className="flex items-center flex-shrink-0"
            onMouseEnter={handleSearchMouseEnter}
            onMouseLeave={handleSearchMouseLeave}
          >
            {/* Only show correct search UI when we know we're on client side */}
            {isClient && (
              <>
                {/* Desktop Search Form - Always visible on large screens */}
                {!isMobileView && !isTabletView && (
                  <form 
                    ref={searchFormRef}
                    onSubmit={handleSearch} 
                    className="relative flex items-stretch"
                  >
                    <input
                      type="text"
                      placeholder="Tìm kiếm..."
                      className="bg-gray-800 border-none text-white placeholder-gray-400 rounded-l-lg px-4 h-10 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm w-40 xl:w-56"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setIsSearchVisible(true)}
                      onBlur={() => !searchQuery && setIsSearchVisible(false)}
                    />
                    <button 
                      type="submit" 
                      className="bg-blue-600 text-white px-3 sm:px-4 rounded-r-lg hover:bg-blue-700 transition-colors flex items-center justify-center h-10"
                    >
                      <MagnifyingGlassIcon className="h-5 w-5" />
                    </button>
                  </form>
                )}
                
                {/* Tablet Search Toggle Button */}
                {isTabletView && (
                  <div className="relative">
                    <button
                      className="text-white items-center justify-center h-10 w-10 rounded-full hover:bg-gray-800 transition-colors flex"
                      onClick={toggleSearchVisibility}
                      aria-label="Toggle search"
                    >
                      {isSearchVisible ? (
                        <XMarkIcon className="h-5 w-5" />
                      ) : (
                        <MagnifyingGlassIcon className="h-5 w-5" />
                      )}
                    </button>
                    
                    {/* Tablet Search Form - Appears when toggled */}
                    <AnimatePresence>
                      {isSearchVisible && (
                        <motion.div 
                          className="absolute right-0 top-12 z-20"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          {/* Fixed position backdrop for medium screens */}
                          <div className="fixed inset-0 bg-transparent" onClick={() => setIsSearchVisible(false)} />
                          
                          <div className="relative">
                            <form 
                              ref={searchFormRef}
                              onSubmit={handleSearch}
                              className="bg-gray-900 shadow-xl rounded-lg p-1"
                            >
                              <div className="flex items-stretch">
                                <input
                                  ref={searchInputRef}
                                  type="text"
                                  placeholder="Tìm kiếm..."
                                  className="bg-gray-800 border-none text-white placeholder-gray-400 rounded-l-lg px-4 h-10 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm w-40 md:w-48"
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  autoFocus
                                />
                                <button 
                                  type="submit" 
                                  className="bg-blue-600 text-white px-3 rounded-r-lg hover:bg-blue-700 transition-colors flex items-center justify-center h-10"
                                >
                                  <MagnifyingGlassIcon className="h-5 w-5" />
                                </button>
                              </div>
                            </form>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
                
                {/* Mobile Search Toggle Button */}
                {isMobileView && (
                  <button
                    className="text-white flex items-center justify-center h-10 w-10 rounded-full hover:bg-gray-800 transition-colors"
                    onClick={toggleSearchVisibility}
                    aria-label="Toggle mobile search"
                  >
                    {isSearchVisible ? (
                      <XMarkIcon className="h-5 w-5" />
                    ) : (
                      <MagnifyingGlassIcon className="h-5 w-5" />
                    )}
                  </button>
                )}
              </>
            )}
            
            {/* Mobile menu button */}
            <button 
              className="lg:hidden text-white p-2 ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile search (full width) when toggled */}
        {isClient && isMobileView && (
          <AnimatePresence>
            {isSearchVisible && (
              <motion.form
                ref={searchFormRef}
                onSubmit={handleSearch}
                className="w-full px-2 pb-4"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-stretch w-full">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Tìm kiếm..."
                    className="bg-gray-800 border-none text-white placeholder-gray-400 rounded-l-lg px-4 h-10 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm flex-grow"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700 transition-colors flex items-center justify-center h-10"
                  >
                    <MagnifyingGlassIcon className="h-5 w-5" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        )}
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gray-800 rounded-lg mt-2 mb-4 overflow-hidden shadow-lg"
            >
              <nav className="py-3">
                <ul className="flex flex-col max-h-[calc(100vh-10rem)] overflow-y-auto">
                  {mainNavItems.map((item) => (
                    <MobileMenuItem key={item.title} item={item} />
                  ))}
                </ul>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

// Component MenuItem cho mobile
const MobileMenuItem = ({ item }: { item: typeof mainNavItems[0] }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <li className="border-b border-gray-700 last:border-b-0">
      <div className="flex items-center justify-between px-4 py-3 text-gray-300">
        <Link href={item.href} className="flex-grow hover:text-white font-medium">
          {item.title}
        </Link>
        {item.submenu && (
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="ml-2 p-1.5 rounded hover:bg-gray-700"
            aria-label={isOpen ? "Close submenu" : "Open submenu"}
          >
            <ChevronDownIcon 
              className={`h-5 w-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            />
          </button>
        )}
      </div>
      
      {item.submenu && isOpen && (
        <div className="px-4 pb-3 pt-1 max-h-96 overflow-y-auto">
          {item.submenu.map((submenu) => (
            <div key={submenu.title} className="mb-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{submenu.title}</h4>
              <ul className="space-y-1 pl-3 border-l border-gray-700">
                {submenu.items.map((subItem) => (
                  <li key={subItem.title}>
                    <Link
                      href={subItem.href}
                      className="block px-2 py-1.5 text-sm text-gray-400 hover:text-white"
                    >
                      {subItem.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </li>
  );
};

export default Header;
