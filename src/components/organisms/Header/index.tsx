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

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  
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
        (isHomePage && !isScrolled && !activeSubmenu) ? 'bg-transparent' : 'bg-gray-900 shadow-lg'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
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
                    
                    {/* Dropdown Menu - Enhanced with animations and better styling */}
                    <AnimatePresence>
                      {item.submenu && activeSubmenu === item.title && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 mt-2 bg-white rounded-lg shadow-xl py-4 z-40 overflow-hidden border border-gray-100"
                          style={{ 
                            gridTemplateColumns: `repeat(${getSubmenuColumnCount(item.submenu)}, minmax(180px, 1fr))`,
                            width: `${getSubmenuColumnCount(item.submenu) * 200}px`
                          }}
                          onMouseEnter={() => handleMouseEnter(item.title)}
                          onMouseLeave={handleMouseLeave}
                        >
                          {/* Decorative arrow pointing to parent menu item */}
                          <div className="absolute top-0 left-6 transform -translate-y-full">
                            <div className="border-8 border-transparent border-b-white" />
                          </div>
                          
                          <div className="grid gap-4 p-4" style={{ 
                            gridTemplateColumns: `repeat(${getSubmenuColumnCount(item.submenu)}, minmax(180px, 1fr))`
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
          <div className="flex items-center flex-shrink-0">
            <form 
              ref={searchFormRef}
              onSubmit={handleSearch} 
              className="relative flex items-stretch"
            >
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Tìm kiếm..."
                className="bg-gray-800 border-none text-white placeholder-gray-400 rounded-l-lg px-4 h-10 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit" 
                className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700 transition-colors flex items-center justify-center h-10"
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
            </form>
            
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
