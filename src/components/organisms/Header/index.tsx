import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ChevronDownIcon, 
  Bars3Icon, 
  XMarkIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import Logo from '../../atoms/Logo';
import { mainNavItems } from '@/config/site';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
  
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      // Focus the search input when opening
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  // Calculate the number of columns for the submenu based on items
  const getSubmenuColumnCount = (submenu: typeof mainNavItems[0]['submenu']) => {
    if (!submenu) return 1;
    return Math.min(submenu.length, 4); // Maximum of 4 columns
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled || activeSubmenu || isSearchOpen ? 'bg-gray-900 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Logo variant="light" />
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex space-x-1">
              {mainNavItems.map((item) => (
                <li 
                  key={item.title} 
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.title)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link 
                    href={item.href}
                    className={`px-3 py-2 flex items-center text-sm font-medium rounded-md transition-colors relative ${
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
                  
                  {/* Dropdown Menu - Adjusted width */}
                  {item.submenu && activeSubmenu === item.title && (
                    <div 
                      className="absolute left-0 mt-2 bg-white rounded-md shadow-lg py-2 z-40 grid gap-4 p-4"
                      style={{ 
                        gridTemplateColumns: `repeat(${getSubmenuColumnCount(item.submenu)}, minmax(180px, 1fr))`,
                        width: `${getSubmenuColumnCount(item.submenu) * 200}px`
                      }}
                      onMouseEnter={() => handleMouseEnter(item.title)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.submenu.map((submenu) => (
                        <div key={submenu.title} className="px-4">
                          <h4 className="text-sm font-bold text-gray-900 mb-2">{submenu.title}</h4>
                          <ul className="space-y-1">
                            {submenu.items.map((subItem) => (
                              <li key={subItem.title}>
                                <Link
                                  href={subItem.href}
                                  className="block px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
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
              ))}
            </ul>
          </nav>
          
          {/* Search button */}
          <div className="flex items-center">
            <button 
              className="text-white p-2 hover:bg-gray-800 rounded-full transition-colors"
              onClick={toggleSearch}
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="lg:hidden text-white p-2 ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Search bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="pb-4"
            >
              <form onSubmit={handleSearch} className="flex">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="flex-1 bg-gray-800 border-none text-white placeholder-gray-400 rounded-l-lg py-2 px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700 transition-colors"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gray-800 rounded-lg mt-2 mb-4 overflow-hidden"
            >
              <nav className="py-3">
                <ul className="flex flex-col">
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
      <div className="flex items-center justify-between px-4 py-2 text-gray-300">
        <Link href={item.href} className="flex-grow hover:text-white">
          {item.title}
        </Link>
        {item.submenu && (
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="ml-2 p-1 rounded hover:bg-gray-700"
          >
            <ChevronDownIcon 
              className={`h-4 w-4 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            />
          </button>
        )}
      </div>
      
      {item.submenu && isOpen && (
        <div className="px-4 pb-2">
          {item.submenu.map((submenu) => (
            <div key={submenu.title} className="mb-2">
              <h4 className="text-xs font-bold text-gray-400 mb-1">{submenu.title}</h4>
              <ul className="space-y-1 pl-2 border-l border-gray-700">
                {submenu.items.map((subItem) => (
                  <li key={subItem.title}>
                    <Link
                      href={subItem.href}
                      className="block px-2 py-1 text-sm text-gray-400 hover:text-white"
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
