'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { mainNavItems, NavItem } from '@/config/site';
import { HeaderConfig, HeaderNavItem } from '@/types/siteConfig';
import useActiveMenuStore from '@/store/useActiveMenuStore';
import { useShallow } from 'zustand/react/shallow';

// Union type for navigation items
type NavigationItem = NavItem | (HeaderNavItem & { submenu?: undefined });

interface MobileNavigationProps {
  currentPath: string;
  headerConfig?: HeaderConfig;
  closeMenu?: () => void; // Add a callback to close the menu
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({
  currentPath,
  headerConfig,
  closeMenu,
}) => {
  // Get active menu type from store
  const activeMenuType = useActiveMenuStore(
    useShallow(state => state.activeMenuType),
  );  // Combine default nav items with custom nav items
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

  return (
    <nav className="pt-4 pb-10 px-2">
      <ul className="flex flex-col divide-y divide-gray-100">
        {allNavItems.map((item, index, filteredItems) => (
          <MobileMenuItem
            key={item.title}
            item={item}
            currentPath={currentPath}
            activeMenuType={activeMenuType}
            isFirst={index === 0}
            isLast={index === filteredItems.length - 1}
            closeMenu={closeMenu} // Pass the closeMenu function to each MenuItem
          />
        ))}
      </ul>
    </nav>
  );
};

// Component MenuItem for mobile - improved styling with active state
const MobileMenuItem = ({
  item,
  currentPath,
  activeMenuType,
  isFirst = false,
  isLast = false,
  closeMenu,
}: {
  item: NavigationItem;
  currentPath: string;
  activeMenuType: string | null;
  isFirst?: boolean;
  isLast?: boolean;
  closeMenu?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // Check if the current menu item is active
  const isActive = isMenuItemActive(
    item.href,
    item.type,
    currentPath,
    activeMenuType,
  );

  // Check if any of the submenu items are active
  const hasActiveSubmenu = item.submenu?.some(submenu =>
    submenu.items.some(subItem =>
      isMenuItemActive(subItem.href, subItem.type, currentPath, activeMenuType),
    ),
  );

  // If a submenu item is active or the menu item itself is active, automatically open the submenu
  React.useEffect(() => {
    if (hasActiveSubmenu || isActive) {
      setIsOpen(true);
    }
  }, [hasActiveSubmenu, isActive]);

  return (
    <li className={`${isFirst ? 'pt-0' : 'pt-2'} ${isLast ? 'pb-0' : 'pb-2'}`}>
      <div
        className={`flex items-center justify-between px-4 py-3 h-auto rounded-lg ${isActive || hasActiveSubmenu ? 'bg-blue-50' : ''}`}
      >        <Link
        prefetch
        href={item.href}
        target={'openInNewTab' in item && item.openInNewTab ? '_blank' : undefined}
        rel={'noFollow' in item && item.noFollow ? 'nofollow' : undefined}
        className={`flex-grow font-semibold text-lg py-1 ${isActive || hasActiveSubmenu
          ? 'text-blue-600'
          : 'text-gray-700 hover:text-blue-600'
          }`}
        onClick={closeMenu} // Close the menu when a link is clicked
      >
          {item.title}
        </Link>
        {item.submenu && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-2 p-1.5 flex items-center justify-center h-8 w-8 rounded-lg hover:bg-gray-100 submenu-toggle"
            aria-label={isOpen ? 'Close submenu' : 'Open submenu'}
          >
            <ChevronDownIcon
              className={`h-5 w-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      {item.submenu && isOpen && (
        <div className="px-4 py-2 mt-1 bg-gray-50 rounded-lg">
          {item.submenu.map(submenu => (
            <div key={submenu.title} className="mb-4">
              <Link
                prefetch
                href={submenu.href}
                className="block text-base font-bold text-gray-700 uppercase tracking-wider mb-2 hover:text-blue-600 transition-colors"
                onClick={closeMenu} // Close the menu when a submenu link is clicked
              >
                {submenu.title}
              </Link>
              <ul className="space-y-3 pl-3 border-l border-gray-200">
                {submenu.items.map(subItem => {
                  const isSubItemActive = isMenuItemActive(
                    subItem.href,
                    subItem.type,
                    currentPath,
                    activeMenuType,
                  );
                  return (
                    <li key={subItem.title}>
                      <Link
                        prefetch
                        href={subItem.href}
                        className={`flex items-center px-3 py-2 text-base rounded-lg transition-colors ${isSubItemActive
                          ? 'bg-blue-50 text-blue-600 font-medium'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                          }`}
                        onClick={closeMenu} // Close the menu when a subitem link is clicked
                      >
                        <ChevronRightIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                        {subItem.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </li>
  );
};

// Updated helper function to determine if a path is active
const isMenuItemActive = (
  itemPath: string,
  itemType: string,
  currentPath: string,
  activeMenuType: string | null,
) => {
  // Exact match for homepage
  if (itemPath === '/' && currentPath === '/') return true;

  // For other pages, check if currentPath starts with the item path
  // but avoid matching partial segments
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

export default MobileNavigation;
