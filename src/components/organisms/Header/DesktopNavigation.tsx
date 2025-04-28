'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { mainNavItems, NavItem } from '@/config/site';
import { findContentBySlug } from '@/data/mockData';
import useActiveMenuStore from '@/store/useActiveMenuStore';
import { useShallow } from 'zustand/react/shallow';


type RefCallback<T> = (instance: T | null) => void;

interface DesktopNavigationProps {
    currentPath: string;
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ currentPath }) => {
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
    const menuItemRefs = useRef<Record<string, HTMLLIElement | null>>({});
    const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const [isMobileView, setIsMobileView] = useState(false);
    const [isTabletView, setIsTabletView] = useState(false);

    // Check viewport size
    useEffect(() => {
        const checkViewports = () => {
            setIsMobileView(window.innerWidth < 768);
            setIsTabletView(window.innerWidth >= 768 && window.innerWidth < 1024);
        };

        checkViewports();
        window.addEventListener('resize', checkViewports);
        return () => window.removeEventListener('resize', checkViewports);
    }, []);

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

    // Calculate the number of columns for the submenu based on items
    const getSubmenuColumnCount = (
        submenu: NavItem['submenu'],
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
            width: submenuWidth,
        };
    };    // Get active menu type from store
    const activeMenuType = useActiveMenuStore(useShallow(state => state.activeMenuType));

    // Check if a menu item is active
    const isMenuItemActive = (itemPath: string, itemType: string) => {
        // Exact match for homepage
        if (itemPath === '/' && currentPath === '/') return true;

        // For other pages, check if currentPath starts with the item path
        // but avoid matching partial segments (e.g. /khach-san shouldn't match /khach)
        if (itemPath !== '/' && (currentPath.startsWith(itemPath + '/') || currentPath === itemPath)) {
            return true;
        }

        // Nếu không khớp với path, kiểm tra type từ zustand store
        if (activeMenuType && activeMenuType === itemType) {
            return true;
        }

        // For content pages, check if the content type matches the menu item type
        // Extract slug from the path
        const pathParts = currentPath.split('/').filter(Boolean);
        if (pathParts.length > 0) {
            // Use findContentBySlug to get the content
            const content = findContentBySlug(pathParts);

            // If content exists and its type matches the menu item type, consider it active
            if (content && content.contentType === itemType) {
                return true;
            }
        }

        return false;
    };

    return (
        <nav>
            <ul className="flex space-x-1">
                {mainNavItems.map(item => (
                    <li
                        key={item.title}
                        className="relative"
                        onMouseEnter={() => handleMouseEnter(item.title)}
                        onMouseLeave={handleMouseLeave}
                        ref={createRefCallback(item.title)}
                    >
                        <Link
                            prefetch
                            href={item.href}
                            className={`px-1.5 sm:px-2 xl:px-3 py-1 sm:py-1.5 flex items-center text-xs sm:text-sm font-medium rounded-md transition-colors relative ${isMenuItemActive(item.href, item.type)
                                ? 'text-white font-bold'
                                : activeSubmenu === item.title
                                    ? 'text-white'
                                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                                }`}
                        >
                            {item.title}
                            {item.submenu && (
                                <ChevronDownIcon className="h-3 w-3 sm:h-4 sm:w-4 ml-0.5 sm:ml-1" />
                            )}

                            {isMenuItemActive(item.href, item.type) && (
                                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-blue-400 bg-opacity-70"></span>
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
                                                item.submenu,
                                            )}, minmax(160px, 1fr))`,
                                        }}
                                    >
                                        {item.submenu.map(submenu => (
                                            <div key={submenu.title} className="px-2">
                                                <Link href={submenu.href} className="block">
                                                    <h4 className="text-xs sm:text-sm font-bold text-gray-800 mb-1 sm:mb-2 pb-1 border-b border-gray-100 hover:text-blue-600 transition-colors">
                                                        {submenu.title}
                                                    </h4>
                                                </Link>
                                                <ul className="space-y-1">
                                                    {submenu.items.map(subItem => (
                                                        <li key={subItem.title}>
                                                            <Link
                                                                href={subItem.href}
                                                                className={`block px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs sm:text-sm rounded-md transition-colors ${isMenuItemActive(subItem.href, subItem.type)
                                                                    ? 'bg-blue-50 text-blue-700 font-medium'
                                                                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                                                                    }`}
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