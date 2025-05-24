import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { mainNavItems, NavItem } from '@/config/site';
import { HeaderConfig, HeaderNavItem } from '@/types/siteConfig';
import useActiveMenuStore from '@/store/useActiveMenuStore';
import { useShallow } from 'zustand/react/shallow';

type RefCallback<T> = (instance: T | null) => void;

// Union type for navigation items
type NavigationItem = NavItem | (HeaderNavItem & { submenu?: undefined });

interface DesktopNavigationProps {
  currentPath: string;
  headerConfig?: HeaderConfig;
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  currentPath,
  headerConfig,
}) => {
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const menuItemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);  // Combine default nav items with custom nav items
  const allNavItems: NavigationItem[] = React.useMemo(() => {
    const items: NavigationItem[] = [];

    // Add default items if enabled
    if (headerConfig?.showDefaultItems !== false) {
      // Use custom titles for default items if available
      const defaultItemsWithCustomTitles = mainNavItems.map(item => ({
        ...item,
        title: headerConfig?.defaultItemTitles?.[item.href] || item.title
      }));
      items.push(...defaultItemsWithCustomTitles);
    }

    // Add custom items
    if (headerConfig?.customNavItems) {
      const customItems: NavigationItem[] = headerConfig.customNavItems
        .sort((a, b) => a.order - b.order)
        .map(item => ({
          title: item.title,
          href: item.href,
          type: item.type,
          submenu: undefined, // Custom items don't have submenus yet
          openInNewTab: item.openInNewTab,
          noFollow: item.noFollow,
          id: item.id,
          order: item.order,
          isDefault: item.isDefault,
        }));
      items.push(...customItems);
    } return items;
  }, [headerConfig?.showDefaultItems, headerConfig?.customNavItems, headerConfig?.defaultItemTitles]);

  // Create a typed ref callback
  const createRefCallback = (title: string): RefCallback<HTMLLIElement> => {
    return element => {
      menuItemRefs.current[title] = element;
    };
  };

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

  // Calculate submenu position
  const getSubmenuPosition = (title: string) => {
    const menuItem = menuItemRefs.current[title];
    if (!menuItem) return {};

    const menuRect = menuItem.getBoundingClientRect();
    const viewportWidth = window.innerWidth;

    // Create the submenu grid layout
    let gridTemplateColumns = 'auto';

    const menuData = allNavItems.find(item => item.title === title);
    if (menuData?.submenu) {
      // Determine grid layout based on number of submenu sections
      const numSections = menuData.submenu.length;
      if (numSections >= 4) {
        gridTemplateColumns = 'repeat(4, minmax(200px, 1fr))';
      } else if (numSections >= 2) {
        gridTemplateColumns = `repeat(${numSections}, minmax(200px, 1fr))`;
      }
    }

    // Center the submenu relative to the menu item
    let left = menuRect.left;

    // Adjust if the submenu would go off screen
    const submenuWidth = 200 * (menuData?.submenu?.length || 1); // Estimate width based on columns
    if (left + submenuWidth > viewportWidth) {
      left = Math.max(0, viewportWidth - submenuWidth - 20); // 20px margin
    }

    return {
      left: `${left}px`,
      top: `${menuRect.bottom + window.scrollY}px`,
      gridTemplateColumns,
    };
  }; // Get active menu type from store
  const activeMenuType = useActiveMenuStore(
    useShallow(state => state.activeMenuType),
  );

  // Check if a menu item is active
  const isMenuItemActive = (itemPath: string, itemType: string) => {
    // Exact match for homepage
    if (itemPath === '/' && currentPath === '/') return true;

    // For other pages, check if currentPath starts with the item path
    // but avoid matching partial segments (e.g. /khach-san shouldn't match /khach)
    if (
      itemPath !== '/' &&
      (currentPath.startsWith(itemPath + '/') || currentPath === itemPath)
    ) {
      return true;
    }

    // Nếu không khớp với path, kiểm tra type từ zustand store
    if (activeMenuType && activeMenuType === itemType) {
      return true;
    }

    return false;
  };

  return (
    <nav>
      <ul className="flex space-x-1">
        {allNavItems.map(item => (
          <li
            key={item.title}
            className="relative"
            onMouseEnter={() => handleMouseEnter(item.title)}
            onMouseLeave={handleMouseLeave}
            ref={createRefCallback(item.title)}
          >            <Link
            prefetch
            href={item.href}
            target={'openInNewTab' in item && item.openInNewTab ? '_blank' : undefined}
            rel={'noFollow' in item && item.noFollow ? 'nofollow' : undefined}
            className={`px-1.5 sm:px-2 xl:px-3 py-1 sm:py-1.5 flex items-center header-menu-item font-semibold rounded-md transition-colors relative ${isMenuItemActive(item.href, item.type)
              ? 'text-blue-700 font-bold'
              : activeSubmenu === item.title
                ? 'text-gray-900 font-semibold'
                : 'text-gray-800 hover:text-blue-700 hover:bg-gray-100'
              }`}
          >
              {item.title}              {item.submenu && (
                <ChevronDownIcon className="h-4 w-4 sm:h-5 sm:w-5 ml-0.5 sm:ml-1.5" />
              )}{isMenuItemActive(item.href, item.type) && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-blue-600"></span>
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
                  className="absolute mt-2 bg-white rounded-lg shadow-xl py-4 z-40 overflow-hidden border border-gray-100 backdrop-blur-sm"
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
                      gridTemplateColumns:
                        item.submenu.length > 3
                          ? 'repeat(4, minmax(150px, 1fr))'
                          : item.submenu.length > 1
                            ? `repeat(${item.submenu.length}, minmax(150px, 1fr))`
                            : 'auto',
                    }}
                  >
                    {item.submenu.map(submenu => (
                      <div key={submenu.title} className="min-w-[150px]">                        <h4 className="font-bold header-submenu-item text-gray-800 mb-2 px-2">
                        {submenu.title}
                      </h4>
                        <ul className="space-y-1">
                          {submenu.items.map(subItem => (
                            <li key={subItem.title}>
                              <Link
                                href={subItem.href} className={`block px-2 py-1.5 header-submenu-item rounded-md transition-colors ${isMenuItemActive(
                                  subItem.href,
                                  subItem.type,
                                )
                                  ? 'bg-blue-50 text-blue-600 font-medium'
                                  : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                                  }`}
                                prefetch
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
  );
};

export default DesktopNavigation;
