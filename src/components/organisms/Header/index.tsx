import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import Logo from "../../atoms/Logo";
import { mainNavItems } from "@/config/site";
import useModalStore from "@/store/useModalStore";

// Create a properly typed ref callback function
type RefCallback<T> = (instance: T | null) => void;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isSearchHovered, setIsSearchHovered] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isTabletView, setIsTabletView] = useState(false);
  const [isShortScreen, setIsShortScreen] = useState(false);
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const menuItemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isClient, setIsClient] = useState(false);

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

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when user navigates to a new page
    setIsMobileMenuOpen(false);
    // Reset search visibility on navigation
    setIsSearchVisible(false);
  }, [pathname]);

  // Update modal state when mobile menu is opened/closed
  useEffect(() => {
    // When mobile menu is open, treat it like a modal is open
    // to hide action buttons
    setModalOpen(isMobileMenuOpen);

    // Clean up on component unmount
    return () => {
      setModalOpen(false);
    };
  }, [isMobileMenuOpen, setModalOpen]);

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
      window.location.href = `/tim-kiem?q=${encodeURIComponent(searchQuery)}`;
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
  const getSubmenuColumnCount = (
    submenu: (typeof mainNavItems)[0]["submenu"]
  ) => {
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
    if (typeof window === "undefined") return { left: 0 };

    const menuItem = menuItemRefs.current[title];
    if (!menuItem) return { left: 0 };

    const rect = menuItem.getBoundingClientRect();
    const menuItemCenter = rect.left + rect.width / 2;
    const viewportWidth = window.innerWidth;
    const submenu = mainNavItems.find((item) => item.title === title)?.submenu;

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
      width: submenuWidth,
    };
  };

  // Determine if header should be transparent
  // Always show background on mobile/small screens, tablet screens, when search is active or hovered
  const isHeaderTransparent =
    isHomePage &&
    !isScrolled &&
    !activeSubmenu &&
    !isMobileView &&
    !isTabletView &&
    !isSearchVisible &&
    !isSearchHovered;

  // Get search button size classes based on screen height
  const getSearchButtonClasses = () => {
    if (isShortScreen) {
      return {
        input:
          "h-7 sm:h-8 text-[10px] sm:text-xs px-2 sm:px-3 w-32 xl:w-44 lg:w-20 rounded-l-lg",
        button: "h-7 sm:h-8 px-1 sm:px-2 rounded-r-lg",
        icon: "h-3 w-3 sm:h-4 sm:w-4",
      };
    }
    return {
      input:
        "h-9 sm:h-10 text-xs sm:text-sm px-3 sm:px-4 w-40 xl:w-56 lg:w-24 rounded-l-lg",
      button: "h-9 sm:h-10 px-1.5 sm:px-3 rounded-r-lg",
      icon: "h-3.5 w-3.5 sm:h-5 sm:w-5",
    };
  };

  // Get mobile search button size classes
  const getMobileSearchClasses = () => {
    if (isShortScreen) {
      return {
        input:
          "h-7 sm:h-9 text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-1 sm:py-2",
        button: "h-7 sm:h-9 px-1 sm:px-2 min-w-[28px] sm:min-w-[36px]",
        icon: "h-2.5 w-2.5 sm:h-3.5 sm:w-3.5",
      };
    }
    return {
      input: "h-8 sm:h-10 text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2.5",
      button: "h-8 sm:h-10 px-1 sm:px-3 min-w-[32px] sm:min-w-[40px]",
      icon: "h-3 w-3 sm:h-4 sm:w-4",
    };
  };

  const searchClasses = getSearchButtonClasses();
  const mobileSearchClasses = getMobileSearchClasses();

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isHeaderTransparent ? "bg-transparent" : "bg-gray-900 shadow-lg"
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
                      className={`px-1.5 sm:px-2 xl:px-3 py-1 sm:py-1.5 flex items-center text-xs sm:text-sm font-medium rounded-md transition-colors relative ${
                        activeSubmenu === item.title
                          ? "text-white"
                          : "text-gray-300 hover:text-white hover:bg-gray-800"
                      }`}
                    >
                      {item.title}
                      {item.submenu && (
                        <ChevronDownIcon className="h-3 w-3 sm:h-4 sm:w-4 ml-0.5 sm:ml-1" />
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

                          <div
                            className="grid gap-2 sm:gap-4 p-2 sm:p-4"
                            style={{
                              gridTemplateColumns: `repeat(${getSubmenuColumnCount(
                                item.submenu
                              )}, minmax(160px, 1fr))`,
                            }}
                          >
                            {item.submenu.map((submenu) => (
                              <div key={submenu.title} className="px-2">
                                <Link href={submenu.href} className="block">
                                  <h4 className="text-xs sm:text-sm font-bold text-gray-800 mb-1 sm:mb-2 pb-1 border-b border-gray-100 hover:text-blue-600 transition-colors">
                                    {submenu.title}
                                  </h4>
                                </Link>
                                <ul className="space-y-1">
                                  {submenu.items.map((subItem) => (
                                    <li key={subItem.title}>
                                      <Link
                                        href={subItem.href}
                                        className="block px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs sm:text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors"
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

          {/* Search on the right */}
          <div
            className="flex items-center flex-shrink-0"
            onMouseEnter={handleSearchMouseEnter}
            onMouseLeave={handleSearchMouseLeave}
          >
            {/* Only show correct search UI when we know we're on client side */}
            {isClient && (
              <>
                {/* Desktop Search Form - Only visible on large screens */}
                {!isMobileView && !isTabletView && (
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
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setIsSearchVisible(true)}
                      onBlur={() => !searchQuery && setIsSearchVisible(false)}
                    />
                    <button
                      type="submit"
                      className={`bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center search-button ${searchClasses.button}`}
                    >
                      <MagnifyingGlassIcon className={searchClasses.icon} />
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gray-800 rounded-lg mt-2 mb-4 overflow-hidden shadow-lg"
            >
              {/* Search form inside mobile menu */}
              <div className="p-2 sm:p-3 border-b border-gray-700">
                <form
                  ref={searchFormRef}
                  onSubmit={handleSearch}
                  className="w-full"
                >
                  <div className="flex items-stretch w-full">
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Tìm kiếm..."
                      className={`bg-gray-700 border-none text-white placeholder-gray-400 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:outline-none flex-grow ${mobileSearchClasses.input}`}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button
                      type="submit"
                      className={`bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors flex items-center justify-center search-button mobile-search-button ${mobileSearchClasses.button}`}
                    >
                      <MagnifyingGlassIcon
                        className={mobileSearchClasses.icon}
                      />
                    </button>
                  </div>
                </form>
              </div>

              <nav className="pt-0 pb-3">
                <ul className="flex flex-col max-h-[calc(100vh-12rem)] overflow-y-auto">
                  {mainNavItems
                    .map((item, index, filteredItems) => (
                      <MobileMenuItem
                        key={item.title}
                        item={item}
                        isFirst={index === 0}
                        isLast={index === filteredItems.length - 1}
                      />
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
const MobileMenuItem = ({
  item,
  isFirst = false,
  isLast = false,
}: {
  item: (typeof mainNavItems)[0];
  isFirst?: boolean;
  isLast?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className={`border-b border-gray-700 last:border-b-0 ${
        isFirst ? "pt-0" : ""
      } ${isLast ? "pb-0" : ""}`}
    >
      <div className="flex items-center justify-between px-3 py-1.5 h-auto text-gray-300">
        <Link
          href={item.href}
          className="flex-grow hover:text-white font-medium text-xs sm:text-sm py-1"
        >
          {item.title}
        </Link>
        {item.submenu && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-1 sm:ml-2 p-1 flex items-center justify-center h-6 w-6 sm:h-7 sm:w-7 rounded hover:bg-gray-700 submenu-toggle"
            aria-label={isOpen ? "Close submenu" : "Open submenu"}
          >
            <ChevronDownIcon
              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 transform transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>

      {item.submenu && isOpen && (
        <div className="px-4 pb-2 pt-1 max-h-96 overflow-y-auto">
          {item.submenu.map((submenu) => (
            <div key={submenu.title} className="mb-2">
              <Link
                href={submenu.href}
                className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 hover:text-gray-200 transition-colors"
              >
                {submenu.title}
              </Link>
              <ul className="space-y-1 pl-2 border-l border-gray-700">
                {submenu.items.map((subItem) => (
                  <li key={subItem.title}>
                    <Link
                      href={subItem.href}
                      className="block px-1.5 py-1 text-xs sm:text-sm text-gray-400 hover:text-white"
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
