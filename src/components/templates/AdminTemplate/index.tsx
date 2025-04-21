'use client';
import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import useAdminStore from '@/store/useAdminStore';
import { AdminMenuItem } from '@/types/admin';

// Define admin menu items
const menuItems: AdminMenuItem[] = [
    {
        id: 'dashboard',
        title: 'Tổng quan',
        icon: 'home',
        path: '/admin',
    },
    {
        id: 'news',
        title: 'Tin tức',
        icon: 'newspaper',
        path: '#',
        children: [
            {
                id: 'news-list',
                title: 'Danh sách bài viết',
                path: '/admin/news',
            },
            {
                id: 'news-categories',
                title: 'Danh mục tin tức',
                path: '/admin/news/categories',
            },
            {
                id: 'news-tags',
                title: 'Thẻ tin tức',
                path: '/admin/news/tags',
            }
        ],
    },
    {
        id: 'users',
        title: 'Người dùng',
        icon: 'users',
        path: '/admin/users',
    },
    {
        id: 'settings',
        title: 'Cài đặt',
        icon: 'settings',
        path: '/admin/settings',
    },
];

interface AdminTemplateProps {
    children: React.ReactNode;
}

const AdminTemplate: React.FC<AdminTemplateProps> = ({ children }) => {
    const pathname = usePathname();
    const router = useRouter();
    const { logout, user } = useAdminStore();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

    // Set initially expanded menus based on current path
    useEffect(() => {
        const initialExpandedMenus: string[] = [];

        // Helper function to check and expand parent menus based on current path
        const findAndExpandParentMenus = (items: AdminMenuItem[], parentId?: string) => {
            items.forEach(item => {
                // If this is the active item or contains the active path
                if (item.path === pathname ||
                    (item.children && pathname.startsWith(item.path) && item.path !== '#')) {
                    if (parentId) {
                        initialExpandedMenus.push(parentId);
                    }
                    if (item.children) {
                        initialExpandedMenus.push(item.id);
                    }
                }

                // Check children recursively
                if (item.children) {
                    findAndExpandParentMenus(item.children, item.id);
                }
            });
        };

        findAndExpandParentMenus(menuItems);
        setExpandedMenus(initialExpandedMenus);
    }, [pathname]);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const toggleExpandMenu = (menuId: string) => {
        setExpandedMenus(prev =>
            prev.includes(menuId)
                ? prev.filter(id => id !== menuId)
                : [...prev, menuId]
        );
    };

    const handleLogout = () => {
        logout();
        router.push('/admin');
    };    // Check if menu item is active
    const isMenuActive = (item: AdminMenuItem): boolean => {
        // Check if current path matches this item's path
        if (item.path === pathname) {
            return true;
        }

        // For items with children, check if any child or grandchild is active
        if (item.children) {
            return item.children.some(child => {
                if (child.path === pathname) {
                    return true;
                }
                // Recursively check grandchildren
                if (child.children) {
                    return child.children.some(grandchild => grandchild.path === pathname);
                }
                return false;
            });
        }

        return false;
    };    // Render menu items recursively to handle nested menus
    const renderMenuItems = (items: AdminMenuItem[], level = 0) => {
        return items.map((item) => {
            const isActive = isMenuActive(item);
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedMenus.includes(item.id);

            return (
                <div key={item.id} className={`mb-1`}>
                    {/* Main menu item */}                    <div
                        className={`flex items-center cursor-pointer ${sidebarOpen ? 'px-4' : 'px-2'} py-2 rounded-md ${isActive
                            ? 'bg-gray-900 text-white'
                            : level === 0
                                ? 'text-gray-800 font-medium hover:bg-gray-100'
                                : 'text-gray-700 hover:bg-gray-50'
                            } ${level > 0 && sidebarOpen ? 'pl-' + (level * 4 + 4) : ''}`}
                        onClick={() => {
                            if (hasChildren) {
                                toggleExpandMenu(item.id);
                            } else if (item.path !== '#') {
                                router.push(item.path);
                            }
                        }}
                    >                        <div className="flex-1 flex items-center">
                            {/* Icon placeholder with proper centering */}
                            <div className={`${sidebarOpen ? 'w-5' : 'w-full'} flex items-center ${sidebarOpen ? 'justify-start' : 'justify-center'}`}>
                                {item.icon ? (
                                    <i className={`fa-solid fa-${item.icon}`}></i>
                                ) : (
                                    level > 0 && <i className="fa-solid fa-circle text-xs"></i>
                                )}
                            </div>
                            {sidebarOpen && (
                                <span className={`ml-3 truncate text-${level > 0 ? 'sm' : 'base'}`}>
                                    {item.title}
                                </span>
                            )}
                        </div>
                        {hasChildren && sidebarOpen && (
                            <span className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                                <i className="fa-solid fa-chevron-down text-xs"></i>
                            </span>
                        )}
                    </div>{/* Children submenu with animation */}
                    {hasChildren && sidebarOpen && (
                        <div
                            className={`mt-1 space-y-1 overflow-hidden transition-all duration-200 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}
                        >
                            {item.children && renderMenuItems(item.children, level + 1)}
                        </div>
                    )}
                </div>
            );
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}            <div
                className={`bg-white shadow-md transition-all duration-300 ease-in-out z-20 ${sidebarOpen ? 'w-64' : 'w-16'}`}
            >{/* Logo and toggle */}
                <div className="h-16 flex items-center justify-between px-4 border-b bg-gray-900">
                    {sidebarOpen && (
                        <Link href="/admin" className="flex items-center">
                            <Image
                                src="/images/vietnam-tickets-logo.png"
                                alt="Logo"
                                width={120}
                                height={30}
                                className="h-8 w-auto"
                            />
                        </Link>
                    )}
                    <button
                        onClick={toggleSidebar}
                        className="p-1 rounded-full text-white hover:bg-gray-800 flex items-center justify-center w-7 h-7"
                    >
                        <i className={`fas fa-${sidebarOpen ? 'chevron-left' : 'chevron-right'}`}></i>
                    </button>
                </div>

                {/* Menu items */}
                <div className="p-4 overflow-y-auto h-[calc(100vh-4rem)]">
                    {renderMenuItems(menuItems)}
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top navbar */}
                <header className="bg-gray-900 shadow-sm z-10 h-16 text-white">
                    <div className="h-full px-4 flex items-center justify-between">
                        <h1 className="text-xl font-semibold">
                            Admin Dashboard
                        </h1>

                        {/* User dropdown */}
                        <div className="relative">
                            <div className="flex items-center space-x-4">
                                <span className="hidden md:block text-sm">{user?.name}</span>
                                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white cursor-pointer">
                                    {user?.name?.charAt(0) || 'A'}
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="text-white hover:text-red-300"
                                >
                                    <i className="fas fa-sign-out-alt"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminTemplate;
