'use client';
import React from 'react';
import Link from 'next/link';

// Dashboard stats card component
interface StatCardProps {
    title: string;
    value: string | number;
    icon: string;
    color: string;
    path: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, path }) => (
    <Link href={path} className="block">
        <div className={`bg-white rounded-lg shadow-sm overflow-hidden border-l-4 ${color}`}>
            <div className="p-5">
                <div className="flex items-center">
                    <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-600">{title}</h3>
                        <p className="text-2xl font-bold mt-1">{value}</p>
                    </div>
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center ${color.replace('border-', 'bg-').replace('-500', '-100')} text-${color.replace('border-', '').replace('-500', '-500')}`}>
                        <i className={`fas fa-${icon} text-xl`}></i>
                    </div>
                </div>
            </div>
        </div>
    </Link>
);

const AdminDashboardTemplate: React.FC = () => {
    // These would typically come from an API
    const stats = [
        { title: 'Bài viết', value: 7, icon: 'newspaper', color: 'border-blue-500', path: '/admin/news' },
        { title: 'Danh mục', value: 4, icon: 'folder', color: 'border-green-500', path: '/admin/news/categories' },
        { title: 'Thẻ', value: 25, icon: 'tags', color: 'border-yellow-500', path: '/admin/news/tags' },
        { title: 'Bài viết hot', value: 4, icon: 'fire', color: 'border-red-500', path: '/admin/news?filter=hot' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Tổng quan</h1>

            {/* Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            {/* Quick action buttons */}
            <div className="mt-6">
                <h2 className="text-lg font-medium text-gray-700 mb-4">Thao tác nhanh</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/admin/news/create"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <i className="fas fa-plus mr-2"></i>
                        Tạo bài viết mới
                    </Link>
                    <Link
                        href="/admin/news/categories"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
                    >
                        <i className="fas fa-folder-plus mr-2"></i>
                        Quản lý danh mục
                    </Link>
                    <Link
                        href="/admin/news/tags"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700"
                    >
                        <i className="fas fa-tag mr-2"></i>
                        Quản lý thẻ
                    </Link>
                </div>
            </div>

            {/* Recent activities - This would typically be fetched from an API */}
            <div className="mt-6">
                <h2 className="text-lg font-medium text-gray-700 mb-4">Hoạt động gần đây</h2>
                <div className="bg-white shadow-sm rounded-lg overflow-hidden">
                    <ul className="divide-y divide-gray-200">
                        {[
                            { user: 'Admin', action: 'đã tạo bài viết', target: 'Việt Nam mở cửa đón khách du lịch quốc tế', time: '2 giờ trước' },
                            { user: 'Admin', action: 'đã sửa bài viết', target: 'Top 10 bãi biển đẹp nhất Việt Nam 2023', time: '4 giờ trước' },
                            { user: 'Admin', action: 'đã đánh dấu', target: 'Xu hướng du lịch bền vững', time: '1 ngày trước', highlight: 'Hot' },
                            { user: 'Admin', action: 'đã tạo danh mục', target: 'Xu hướng', time: '3 ngày trước' },
                        ].map((activity, index) => (
                            <li key={index} className="px-4 py-3">
                                <div className="flex items-center space-x-3">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                                            A
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-900">
                                            <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                                            <span className="font-medium">{activity.target}</span>
                                            {activity.highlight && (
                                                <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    {activity.highlight}
                                                </span>
                                            )}
                                        </p>
                                        <p className="text-sm text-gray-500">{activity.time}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardTemplate;
