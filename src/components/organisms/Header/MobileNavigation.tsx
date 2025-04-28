'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { mainNavItems, NavItem } from '@/config/site';
import { findContentBySlug } from '@/data/mockData';
import useActiveMenuStore from '@/store/useActiveMenuStore';
import { useShallow } from 'zustand/react/shallow';

interface MobileNavigationProps {
    currentPath: string;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ currentPath }) => {
    // Get active menu type from store
    const activeMenuType = useActiveMenuStore(useShallow(state => state.activeMenuType));

    return (
        <nav className="pt-1 pb-3">
            <ul className="flex flex-col max-h-[calc(100vh-12rem)] overflow-y-auto divide-y divide-gray-700">
                {mainNavItems.map((item, index, filteredItems) => (
                    <MobileMenuItem
                        key={item.title}
                        item={item}
                        currentPath={currentPath}
                        activeMenuType={activeMenuType}
                        isFirst={index === 0}
                        isLast={index === filteredItems.length - 1}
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
}: {
    item: NavItem;
    currentPath: string;
    activeMenuType: string | null;
    isFirst?: boolean;
    isLast?: boolean;
}) => {
    const [isOpen, setIsOpen] = useState(false);

    // Check if the current menu item is active
    const isActive = isMenuItemActive(item.href, item.type, currentPath, activeMenuType);

    // Check if any of the submenu items are active
    const hasActiveSubmenu = item.submenu?.some(submenu =>
        submenu.items.some(subItem => isMenuItemActive(subItem.href, subItem.type, currentPath, activeMenuType))
    );    // If a submenu item is active or the menu item itself is active, automatically open the submenu
    React.useEffect(() => {
        if (hasActiveSubmenu || isActive) {
            setIsOpen(true);
        }
    }, [hasActiveSubmenu, isActive]); return (
        <li
            className={`${isFirst ? 'pt-0' : ''} ${isLast ? 'pb-0' : ''}`}
        >
            <div className={`flex items-center justify-between px-4 py-3 h-auto ${isActive || hasActiveSubmenu ? 'bg-blue-600' : ''}`}>
                <Link
                    prefetch
                    href={item.href}
                    className={`flex-grow font-medium text-sm sm:text-base py-1 ${isActive || hasActiveSubmenu
                        ? 'text-white'
                        : 'text-gray-300 hover:text-white'
                        }`}
                >
                    {item.title}
                </Link>
                {item.submenu && (
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="ml-1 sm:ml-2 p-1 flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-lg hover:bg-gray-700 submenu-toggle"
                        aria-label={isOpen ? 'Close submenu' : 'Open submenu'}
                    >
                        <ChevronDownIcon
                            className={`h-4 w-4 sm:h-5 sm:w-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                    </button>
                )}
            </div>

            {item.submenu && isOpen && (
                <div className="px-4 pb-3 pt-0 max-h-96 overflow-y-auto bg-gray-750">
                    {item.submenu.map(submenu => (
                        <div key={submenu.title} className="mb-3">
                            <Link
                                href={submenu.href}
                                className="block text-sm font-bold text-gray-300 uppercase tracking-wider mb-2 hover:text-blue-400 transition-colors"
                            >
                                {submenu.title}                            </Link>
                            <ul className="space-y-2 pl-3 border-l border-gray-700">
                                {submenu.items.map(subItem => {
                                    const isSubItemActive = isMenuItemActive(subItem.href, subItem.type, currentPath, activeMenuType);
                                    return (
                                        <li key={subItem.title}>
                                            <Link
                                                href={subItem.href}
                                                className={`block px-2 py-1.5 text-sm rounded-lg transition-colors ${isSubItemActive
                                                    ? 'bg-blue-600 text-white font-medium'
                                                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                                                    }`}
                                            >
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
const isMenuItemActive = (itemPath: string, itemType: string, currentPath: string, activeMenuType: string | null) => {
    // Exact match for homepage
    if (itemPath === '/' && currentPath === '/') return true;

    // For other pages, check if currentPath starts with the item path
    // but avoid matching partial segments
    if (itemPath !== '/' && (currentPath.startsWith(itemPath + '/') || currentPath === itemPath)) {
        return true;
    }

    // Nếu không khớp với path, kiểm tra type từ zustand store
    if (activeMenuType && activeMenuType === itemType) {
        return true;
    }

    // For content pages, check if the content type matches the menu item type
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

export default MobileNavigation;
