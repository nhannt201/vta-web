'use client';
import React, { useState, useEffect, useLayoutEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import useAdminStore from '@/store/useAdminStore';
import { AdminMenuItem } from '@/types/admin';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/atoms/Popover';
// Import Lucide icons
import {
  Home,
  FileText,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Image as ImageIcon,
  Copy,
  MessageSquare,
  LogOut,
  User,
  Ticket,
  Compass,
  Building,
  Tag,
  UserPen
} from 'lucide-react';

// Create a custom hook for sidebar state
const useSidebarState = () => {
  // Default to false on mobile, true on desktop
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  // Use useLayoutEffect to prevent flickering
  // This runs synchronously before browser paint
  useLayoutEffect(() => {
    // Only run initialization once
    if (initialized) return;

    const checkMobile = () => {
      return window.innerWidth < 768;
    };

    try {
      const mobile = checkMobile();
      setIsMobile(mobile); const savedState = localStorage.getItem('adminSidebarOpen');
      if (savedState !== null && !mobile) {
        // Only use saved state on desktop
        setSidebarOpen(savedState === 'true');
      } else {
        // Default: closed on mobile, open on desktop
        setSidebarOpen(!mobile);
      }
    } catch (error) {
      // Ignore any localStorage errors
      console.warn('Failed to access localStorage:', error);
    }

    setInitialized(true);    // Listen for resize events
    const handleResize = () => {
      const mobile = checkMobile();
      setIsMobile(mobile);

      // Don't automatically close sidebar on mobile resize
      // Let user manually control it
    };

    window.addEventListener('resize', handleResize); return () => window.removeEventListener('resize', handleResize);
  }, []); // Remove sidebarOpen dependency to prevent re-initialization

  const toggleSidebar = () => {
    const newState = !sidebarOpen;
    setSidebarOpen(newState);

    try {
      // Only save to localStorage on desktop
      if (typeof window !== 'undefined' && window.innerWidth >= 768) {
        localStorage.setItem('adminSidebarOpen', String(newState));
      }
    } catch (error) {
      console.warn('Failed to save to localStorage:', error);
    }
  };

  return { sidebarOpen, toggleSidebar, initialized, isMobile };
};

// Define admin menu items with Lucide icon names
const menuItems: AdminMenuItem[] = [
  {
    id: 'dashboard',
    title: 'Trang quản trị',
    icon: 'home',
    path: '/admin',
  },
  // {
  //     id: 'promotions',
  //     title: 'Khuyến mãi',
  //     icon: 'tag',
  //     path: '/admin/promotions',
  //     children: [
  //         {
  //             id: 'promotions-list',
  //             title: 'Tất cả khuyến mãi',
  //             path: '/admin/promotions',
  //         },
  //         {
  //             id: 'promotions-create',
  //             title: 'Thêm khuyến mãi',
  //             path: '/admin/promotions/create',
  //         },
  //         {
  //             id: 'promotions-categories',
  //             title: 'Danh mục khuyến mãi',
  //             path: '/admin/promotions/categories',
  //         }
  //     ],
  // },
  // {
  //     id: 'tours',
  //     title: 'Tour du lịch',
  //     icon: 'compass',
  //     path: '/admin/tours',
  //     children: [
  //         {
  //             id: 'tours-list',
  //             title: 'Tất cả tour',
  //             path: '/admin/tours',
  //         },
  //         {
  //             id: 'tours-create',
  //             title: 'Thêm tour',
  //             path: '/admin/tours/create',
  //         },
  //         {
  //             id: 'tours-categories',
  //             title: 'Danh mục tour',
  //             path: '/admin/tours/categories',
  //         },
  //         {
  //             id: 'tours-locations',
  //             title: 'Địa điểm',
  //             path: '/admin/tours/locations',
  //         }
  //     ],
  // },
  // {
  //     id: 'hotels',
  //     title: 'Khách sạn',
  //     icon: 'building',
  //     path: '/admin/hotels',
  //     children: [
  //         {
  //             id: 'hotels-list',
  //             title: 'Tất cả khách sạn',
  //             path: '/admin/hotels',
  //         },
  //         {
  //             id: 'hotels-create',
  //             title: 'Thêm khách sạn',
  //             path: '/admin/hotels/create',
  //         },
  //         {
  //             id: 'hotels-categories',
  //             title: 'Loại phòng',
  //             path: '/admin/hotels/room-types',
  //         },
  //         {
  //             id: 'hotels-amenities',
  //             title: 'Tiện nghi',
  //             path: '/admin/hotels/amenities',
  //         }
  //     ],
  // },
  {
    id: 'news',
    title: 'Tin tức',
    icon: 'document',
    path: '/admin/news',
    children: [
      {
        id: 'news-list',
        title: 'Tất cả bài viết',
        path: '/admin/news',
      },
      {
        id: 'news-create',
        title: 'Thêm Bài Viết',
        path: '/admin/news/create',
      },
      {
        id: 'news-categories',
        title: 'Danh mục',
        path: '/admin/news/categories',
      },
      {
        id: 'news-tags',
        title: 'Thẻ',
        path: '/admin/news/tags',
      },
    ],
  },
  {
    id: 'media',
    title: 'Media',
    icon: 'photo',
    path: '/admin/media',
  },
  {
    id: 'subscriptions',
    title: 'Đăng ký',
    icon: 'mail',
    path: '/admin/subscriptions',
  },
  {
    id: 'users',
    title: 'Người dùng',
    icon: 'users',
    path: '/admin/users',
    children: [
      {
        id: 'users-list',
        title: 'Tất cả người dùng',
        path: '/admin/users',
      },
      {
        id: 'users-create',
        title: 'Thêm người dùng mới',
        path: '/admin/users/create',
      },
    ],
  },
  {
    id: 'profile',
    title: 'Hồ sơ',
    icon: 'profile',
    path: '/admin/profile',
  },
  {
    id: 'static-pages',
    title: 'Trang tĩnh',
    icon: 'file-text',
    path: '/admin/static-pages',
  },
  {
    id: 'site-config',
    title: 'Cấu hình trang web',
    icon: 'settings',
    path: '/admin/site-config',
  },

];

// Helper function to get the correct Lucide icon component
const getIconComponent = (iconName: string | undefined) => {
  if (!iconName) return <FileText size={18} />;

  switch (iconName) {
    case 'home':
      return <Home size={18} />; case 'document':
      return <FileText size={18} />;
    case 'file-text':
      return <FileText size={18} />;
    case 'users':
      return <Users size={18} />; case 'cog':
      return <Settings size={18} />;
    case 'settings':
      return <Settings size={18} />;
    case 'photo':
      return <ImageIcon size={18} />;
    case 'document-duplicate':
      return <Copy size={18} />;
    case 'chat':
      return <MessageSquare size={18} />;
    case 'tag':
      return <Tag size={18} />;
    case 'compass':
      return <Compass size={18} />;
    case 'building':
      return <Building size={18} />;
    case 'ticket':
      return <Ticket size={18} />;
    case 'mail':
      return <MessageSquare size={18} />;
    case 'profile':
      return <UserPen size={18} />;
    case 'settings':
      return <Settings size={18} />;
    default:
      return <FileText size={18} />;
  }
};

interface AdminTemplateProps {
  children: React.ReactNode;
}

const AdminTemplate: React.FC<AdminTemplateProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAdminStore(); const { sidebarOpen, toggleSidebar, initialized } = useSidebarState(); const [isScrolled, setIsScrolled] = useState(false);
  // Danh sách trang chỉ dành cho admin
  const adminOnlyPages = ['/admin/users', '/admin/users/create', '/admin/site-config', '/admin/subscriptions', '/admin/static-pages'];
  const isAdminOnlyPage = adminOnlyPages.some(page =>
    pathname.startsWith(page),
  );

  // Danh sách trang Category chỉ dành cho admin và editor
  const categoriesPages = [
    '/admin/news/categories',
    '/admin/hotels/room-types',
    '/admin/tours/categories',
    '/admin/promotions/categories',
  ];
  const isCategoryPage = categoriesPages.some(page =>
    pathname.startsWith(page),
  );
  useEffect(() => {
    // Nếu trang chỉ dành cho admin và user không phải admin
    if (isAdminOnlyPage && user?.role !== 'admin') {
      router.push('/admin');
      return;
    }

    // Nếu trang là category và user là collaborator, redirect về trang admin
    if (isCategoryPage && user?.role === 'collaborator') {
      router.push('/admin');
      return;
    }    // Hàm kiểm tra vai trò của người dùng hiện tại
    async function checkUserRoleFromServer() {
      try {
        const isValidRole = await useAdminStore.getState().verifyUserRole();
        const currentUser = useAdminStore.getState().user;

        if (!isValidRole) {
          // Nếu vai trò không hợp lệ hoặc đã thay đổi
          if (isAdminOnlyPage) {
            // Nếu đang ở trang admin thì chuyển về dashboard
            router.push('/admin');
          }
        } else if (currentUser?.role !== 'admin') {
          // Nếu user không phải admin và đang ở trang chỉ dành cho admin, redirect
          if (isAdminOnlyPage) {
            router.push('/admin');
          } else if (currentUser?.role === 'collaborator' && isCategoryPage) {
            // Nếu user là collaborator và đang ở trang category, redirect
            router.push('/admin');
          }
        }
      } catch (error) {
        console.error('Error checking user role:', error);
      }
    }

    // Kiểm tra vai trò ngay khi component mount hoặc route thay đổi
    checkUserRoleFromServer();

    // Thiết lập kiểm tra định kỳ mỗi 20 giây
    const roleCheckInterval = setInterval(() => {
      checkUserRoleFromServer();
    }, 20000); // 20 giây        // Xóa interval khi component unmount
    return () => {
      clearInterval(roleCheckInterval);
    };
  }, [user, pathname, router, logout, isAdminOnlyPage, isCategoryPage]);

  // Listen for scroll to add shadow to header when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Check if menu item is active
  const isMenuActive = (item: AdminMenuItem): boolean => {
    // Check if current path matches this item's path exactly
    if (item.path === pathname) {
      return true;
    }

    // Special case for news edit pages - activate the news parent menu
    if (
      item.id === 'news' &&
      (pathname.startsWith('/admin/news/edit/') ||
        (pathname.match(/\/admin\/news\/[a-zA-Z0-9-]+$/) &&
          !pathname.match(/\/(create|categories|tags)$/)))
    ) {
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
          return child.children.some(
            grandchild => grandchild.path === pathname,
          );
        }
        return false;
      });
    }

    return false;
  }; // Determine whether a submenu should be shown
  const shouldShowSubmenu = (item: AdminMenuItem): boolean => {
    // Only show submenu if the item or one of its children is active
    return isMenuActive(item);
  };

  const handleLogout = () => {
    logout();
    router.push('/admin');
  };

  // Render menu items recursively to handle nested menus
  const renderMenuItems = (items: AdminMenuItem[], level = 0) => {
    return items.map(item => {      // Skip users, subscriptions, site-config, and static-pages menus for non-admin users
      if ((item.id === 'users' || item.id === 'subscriptions' || item.id === 'site-config' || item.id === 'static-pages') && user?.role !== 'admin') {
        return null;
      }

      const isActive = isMenuActive(item);
      const hasChildren = item.children && item.children.length > 0;
      const showSubmenu = hasChildren && sidebarOpen && shouldShowSubmenu(item);

      // For parent items (level 0)
      if (level === 0) {
        return (
          <div key={item.id} className="mb-0.5">
            {/* Main menu item with blue highlight when active */}            <Link
              href={item.path}
              prefetch
              className={`block py-3 md:py-2 px-3 text-sm group transition-colors ${isActive
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
            >
              <div className="flex items-center">
                <div className="w-5 h-5 flex items-center justify-center">
                  {getIconComponent(item.icon)}
                </div>
                {sidebarOpen && <span className="ml-2 truncate">{item.title}</span>}
              </div>
            </Link>{' '}
            {/* Show children only if the item is active or a child is active */}
            {showSubmenu && (
              <div className="bg-gray-900">
                {item.children?.map(child => {
                  // Skip categories menu for collaborator users
                  if (
                    user?.role === 'collaborator' &&
                    (child.id === 'news-categories' ||
                      child.id === 'hotels-categories' ||
                      child.id === 'tours-categories' ||
                      child.id === 'promotions-categories')
                  ) {
                    return null;
                  }

                  return (<Link
                    prefetch
                    key={child.id}
                    href={child.path}
                    className={`block pl-5 pr-3 py-2 md:py-1.5 text-sm border-l-2 transition-colors ${child.path === pathname
                      ? 'border-blue-500 bg-gray-700 text-white'
                      : 'border-transparent text-gray-300 hover:border-gray-400 hover:bg-gray-700 hover:text-white'
                      }`}
                  >
                    <span className="truncate">{child.title}</span>
                  </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      }

      // For any nested children beyond the first level
      return (
        <Link
          key={item.id}
          prefetch
          href={item.path}
          className={`block pl-8 pr-3 py-1.5 text-sm ${item.path === pathname
            ? 'bg-gray-700 text-white'
            : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
        >
          {item.title}
        </Link>
      );
    });
  };

  // Only render the UI once we've read the stored sidebar state
  // This prevents layout shifts between server and client render
  if (!initialized) {
    return <div className="bg-gray-100 min-h-screen"></div>;
  } return (
    <div className="min-h-screen bg-gray-50">      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-opacity-40 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Fixed sidebar - responsive design */}
      <div
        className={`fixed top-0 left-0 h-screen bg-gray-800 z-50 transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${sidebarOpen ? 'w-64 md:w-48' : 'w-64 md:w-12'}`}
      >{/* Logo and toggle */}
        <div className="h-12 md:h-10 flex items-center justify-between px-3 border-b border-gray-700 bg-gray-800">
          {sidebarOpen && (
            <Link href="/admin" className="flex items-center" prefetch>
              <Image
                src="/images/vietnam-tickets-logo.png"
                alt="Logo"
                width={120}
                height={30}
                className="h-8 md:h-7 w-auto"
              />
            </Link>
          )}
          <button
            onClick={toggleSidebar}
            className="p-1 text-gray-400 hover:text-white flex items-center justify-center"
          >
            {sidebarOpen ? (
              <ChevronLeft size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>
        </div>

        {/* Menu items */}
        <div className="overflow-y-auto h-[calc(100vh-3rem)] md:h-[calc(100vh-2.5rem)]">
          <nav>{renderMenuItems(menuItems)}</nav>
        </div>
      </div>

      {/* Main content with responsive margin */}
      <div className={`transition-all duration-300 ease-in-out
        ${sidebarOpen ? 'md:ml-48' : 'md:ml-12'}`}>        {/* Fixed top navbar - responsive design */}
        <header
          className={`fixed top-0 right-0 left-0 z-30 transition-all duration-300 ease-in-out
                    ${sidebarOpen ? 'md:pl-48' : 'md:pl-12'}
                    ${isScrolled ? 'shadow-md' : ''}`}
        >          <div className="h-12 md:h-10 bg-white border-b border-gray-200 flex items-center justify-between px-4">
            <div className="flex items-center">
              {/* Mobile hamburger menu */}
              <button
                onClick={toggleSidebar}
                className="mr-3 p-1 text-gray-600 hover:text-gray-900 md:hidden flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-sm md:text-base font-medium text-gray-800">
                Vietnam Tickets Admin
              </h1>
            </div>
            {/* Right side elements */}
            <div className="flex items-center space-x-2 md:space-x-4">
              <Link
                prefetch
                href="/"
                className="flex items-center text-xs text-gray-600 hover:text-gray-900"
              >
                <Home size={16} className="mr-1" />
                <span className="hidden sm:inline">Xem trang</span>
              </Link>              {/* User dropdown */}
              <div className="relative">
                <Popover>
                  <PopoverTrigger>
                    <button className="flex items-center text-xs text-gray-600 hover:text-gray-900">
                      <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs sm:text-sm">
                        {(
                          user?.fullName ||
                          user?.username ||
                          user?.name ||
                          'A'
                        ).charAt(0)}
                      </div>                      <span className="hidden lg:block text-xs text-gray-600 max-w-[100px] truncate ml-1 md:ml-2">
                        {user?.fullName ||
                          user?.username ||
                          user?.name ||
                          'Unknown'}
                      </span>
                      <ChevronDown size={12} className="ml-1" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56 p-0" align="end" sideOffset={5}>
                    <div className="px-4 py-3 text-xs text-gray-700 border-b border-gray-100">
                      Đã đăng nhập với{' '}
                      <strong>
                        {user?.username || user?.name || 'Unknown'}
                      </strong>
                    </div>
                    <Link
                      prefetch
                      href="/admin/profile"
                      className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-100"
                    >
                      <User size={12} className="inline mr-2" />
                      Hồ sơ
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut size={12} className="inline mr-2" />
                      Đăng xuất
                    </button>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        </header>

        {/* Page content with responsive padding */}
        <main className="pt-14 md:pt-16 px-4 md:px-6 pb-6 bg-gray-50 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminTemplate;
