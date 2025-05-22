import React from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { NewsItem, Tag, Category } from '@/types/news';
import AdminCard from '@/components/molecules/AdminCard';
// Import Lucide icons
import { Newspaper, Folder, Tag as TagIcon, Plus, FolderPlus } from 'lucide-react';

// Dashboard stats card component
interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  path: string;
  isLoading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  path,
  isLoading = false,
}) => (
  <Link href={path} className="block">
    <div
      className={`bg-white rounded-lg shadow-sm overflow-hidden border-l-4 ${color}`}
    >
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-gray-600">{title}</h3>
            {isLoading ? (
              <div className="h-8 bg-gray-200 animate-pulse rounded mt-1 w-16"></div>
            ) : (
              <p className="text-2xl font-bold mt-1">{value}</p>
            )}
          </div>
          <div
            className={`h-12 w-12 rounded-full flex items-center justify-center ${color.replace('border-', 'bg-').replace('-500', '-100')} text-${color.replace('border-', '').replace('-500', '-500')}`}
          >
            {icon}
          </div>
        </div>
      </div>
    </div>
  </Link>
);

// Interface for the dashboard data passed from server
interface DashboardData {
  newsCount: number;
  categoryCount: number;
  tagCount: number;
  recentNews: NewsItem[];
  recentCategories: Category[];
  recentTags: Tag[];
}

interface AdminDashboardTemplateProps {
  dashboardData: DashboardData;
}

const AdminDashboardTemplate: React.FC<AdminDashboardTemplateProps> = ({ dashboardData }) => {
  const {
    newsCount,
    categoryCount,
    tagCount,
    recentNews,
    recentCategories,
    recentTags
  } = dashboardData;

  const isLoading = false; // No longer loading since data is passed from server

  // Stats cards configuration
  const stats = [
    {
      title: 'Bài viết',
      value: newsCount ?? '-',
      icon: <Newspaper size={22} />,
      color: 'border-blue-500',
      path: '/admin/news',
      isLoading,
    },
    {
      title: 'Danh mục',
      value: categoryCount ?? '-',
      icon: <Folder size={22} />,
      color: 'border-green-500',
      path: '/admin/news/categories',
      isLoading,
    },
    {
      title: 'Thẻ',
      value: tagCount ?? '-',
      icon: <TagIcon size={22} />,
      color: 'border-yellow-500',
      path: '/admin/news/tags',
      isLoading,
    },
  ];

  // Filter items by type for specific displays
  const recentTagItems = recentTags.slice(0, 3);
  const recentCategoryItems = recentCategories.slice(0, 3);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Tổng quan</h1>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick action buttons */}
      <div className="mt-6">
        <h2 className="text-lg font-medium text-gray-700 mb-4">
          Thao tác nhanh
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/news/create"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus size={18} className="mr-2" />
            Tạo bài viết mới
          </Link>
          <Link
            href="/admin/news/categories"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
          >
            <FolderPlus size={18} className="mr-2" />
            Quản lý danh mục
          </Link>
          <Link
            href="/admin/news/tags"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700"
          >
            <TagIcon size={18} className="mr-2" />
            Quản lý thẻ
          </Link>
        </div>
      </div>

      {/* Content sections - three equal columns */}
      <div className="mt-6">
        <h2 className="text-lg font-medium text-gray-700 mb-4">
          Nội dung gần đây
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Recent news column */}
          <div>
            <AdminCard noPadding>
              <h3 className="text-sm font-medium text-gray-500 p-3 border-b border-gray-100">Bài viết gần đây</h3>
              {isLoading ? (
                <div className="p-4">
                  <div className="flex flex-col space-y-3">
                    {[1, 2, 3].map(i => (
                      <div
                        key={i}
                        className="flex items-center space-x-3 animate-pulse"
                      >
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : recentNews.length > 0 ? (
                <ul className="divide-y divide-gray-100">
                  {recentNews.map((article, index) => (
                    <li key={index} className="p-3">
                      <Link
                        href={`/admin/news/edit/${article.documentId}`}
                        className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-md"
                      >
                        <Newspaper size={16} className="text-blue-500 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-800 truncate">{article.title}</p>
                          <p className="text-xs text-gray-500 truncate">
                            {formatDistanceToNow(new Date(article.updatedAt), { addSuffix: true, locale: vi })}
                            {article.createdByUser?.fullName && (
                              <> • <span className="italic">{article.createdByUser.fullName}</span></>
                            )}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                  <li className="p-3">
                    <Link
                      href="/admin/news"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center justify-center"
                    >
                      Xem tất cả bài viết <span className="ml-1">→</span>
                    </Link>
                  </li>
                </ul>
              ) : (
                <div className="p-6 text-center text-gray-500">
                  <p>Chưa có bài viết nào</p>
                </div>
              )}
            </AdminCard>
          </div>

          {/* Recent categories column */}
          <div>
            <AdminCard noPadding>
              <h3 className="text-sm font-medium text-gray-500 p-3 border-b border-gray-100">Danh mục gần đây</h3>
              {isLoading ? (
                <div className="p-4">
                  <div className="flex flex-col space-y-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-8 bg-gray-200 animate-pulse rounded"></div>
                    ))}
                  </div>
                </div>
              ) : recentCategoryItems.length > 0 ? (
                <ul className="divide-y divide-gray-100">
                  {recentCategoryItems.map((category, index) => (
                    <li key={index} className="p-3">
                      <Link
                        href={`/admin/news/categories`}
                        className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-md"
                      >
                        <Folder size={16} className="text-green-500" />
                        <div>
                          <p className="font-medium text-gray-800">{category.name}</p>
                          <p className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(category.updatedAt), { addSuffix: true, locale: vi })}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                  <li className="p-3">
                    <Link
                      href="/admin/news/categories"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center justify-center"
                    >
                      Xem tất cả danh mục <span className="ml-1">→</span>
                    </Link>
                  </li>
                </ul>
              ) : (
                <div className="p-6 text-center text-gray-500">
                  <p>Chưa có danh mục nào</p>
                </div>
              )}
            </AdminCard>
          </div>

          {/* Recent tags column */}
          <div>
            <AdminCard noPadding>
              <h3 className="text-sm font-medium text-gray-500 p-3 border-b border-gray-100">Thẻ gần đây</h3>
              {isLoading ? (
                <div className="p-4">
                  <div className="flex flex-col space-y-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-8 bg-gray-200 animate-pulse rounded"></div>
                    ))}
                  </div>
                </div>
              ) : recentTagItems.length > 0 ? (
                <ul className="divide-y divide-gray-100">
                  {recentTagItems.map((tag, index) => (
                    <li key={index} className="p-3">
                      <Link
                        href={`/admin/news/tags`}
                        className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-md"
                      >
                        <TagIcon size={16} className="text-yellow-500" />
                        <div>
                          <p className="font-medium text-gray-800">{tag.name}</p>
                          <p className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(tag.updatedAt), { addSuffix: true, locale: vi })}
                            {tag.news_articles?.count !== undefined &&
                              ` • ${tag.news_articles.count} bài viết`
                            }
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                  <li className="p-3">
                    <Link
                      href="/admin/news/tags"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center justify-center"
                    >
                      Xem tất cả thẻ <span className="ml-1">→</span>
                    </Link>
                  </li>
                </ul>
              ) : (
                <div className="p-6 text-center text-gray-500">
                  <p>Chưa có thẻ nào</p>
                </div>
              )}
            </AdminCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardTemplate;
