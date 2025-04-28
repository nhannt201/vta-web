'use client';
import React from 'react';
import AdminCard from '@/components/molecules/AdminCard';
import { NewsItem } from '@/types/news';
import Button from '@/components/atoms/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Type for news items with index
type NewsItemWithIndex = NewsItem & { [key: string]: unknown };

interface TableColumn<T> {
    key: string;
    header: string;
    renderCell?: (item: T, index?: number) => React.ReactNode;
    width?: string;
}

interface NewsListComponentProps {
    columns: TableColumn<NewsItemWithIndex>[];
    data: NewsItemWithIndex[];
    isLoading: boolean;
    emptyMessage: string;
    idField: keyof NewsItemWithIndex;
    pagination: {
        currentPage: number;
        totalPages: number;
        onPageChange: (page: number) => void;
    };
}

const NewsListComponent: React.FC<NewsListComponentProps> = ({
    columns,
    data,
    isLoading,
    emptyMessage,
    idField,
    pagination,
}) => {
    return (
        <AdminCard noPadding>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map(column => (
                                <th
                                    key={column.key}
                                    scope="col"
                                    className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.key === 'actions' ? 'text-right' : ''}`}
                                    style={column.width ? { width: column.width } : undefined}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {isLoading ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-8 text-center">
                                    <div className="flex justify-center">
                                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                                    </div>
                                    <div className="mt-2 text-sm text-gray-500">Đang tải dữ liệu...</div>
                                </td>
                            </tr>
                        ) : data.length > 0 ? (
                            data.map((item, index) => (
                                <tr key={String(item[idField] || index)} className="hover:bg-gray-50 transition-colors">
                                    {columns.map(column => (
                                        <td
                                            key={`${String(item[idField] || index)}-${column.key}`}
                                            className={`px-6 py-4 whitespace-nowrap ${column.key === 'actions' ? 'text-right' : ''}`}
                                        >
                                            {column.renderCell ? (
                                                column.renderCell(item, index)
                                            ) : (
                                                <div className="text-sm text-gray-900">{String(item[column.key] || '')}</div>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-4 text-center text-sm text-gray-500">
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            {/* Pagination controls */}
            {pagination && (
                <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200 bg-gray-50">
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-700">
                                Trang <span className="font-bold text-blue-600">{pagination.currentPage}</span> / <span className="font-medium">{pagination.totalPages}</span>
                            </p>
                        </div>
                        <div>
                            <nav className="relative z-0 inline-flex rounded-lg overflow-hidden" aria-label="Pagination">
                                {/* Previous page */}
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => pagination.onPageChange(Math.max(1, pagination.currentPage - 1))}
                                    disabled={pagination.currentPage <= 1}
                                    className={`flex items-center px-3 py-2 border border-gray-300 bg-white ${pagination.currentPage <= 1 ? 'opacity-50 cursor-not-allowed text-gray-400' : 'hover:bg-blue-50 text-blue-600'}`}
                                >
                                    <span className="sr-only">Trang trước</span>
                                    <ChevronLeft className="h-5 w-5" />
                                </Button>

                                {/* Page numbers - We'll show 5 page numbers at most */}
                                {Array.from({ length: Math.min(5, pagination.totalPages) }).map((_, i) => {
                                    // Logic to show pages around the current page
                                    let pageNumber;
                                    if (pagination.totalPages <= 5) {
                                        // If 5 or fewer pages total, show all pages 1 through totalPages
                                        pageNumber = i + 1;
                                    } else if (pagination.currentPage <= 3) {
                                        // If near the start, show pages 1-5
                                        pageNumber = i + 1;
                                    } else if (pagination.currentPage >= pagination.totalPages - 2) {
                                        // If near the end, show the last 5 pages
                                        pageNumber = pagination.totalPages - 4 + i;
                                    } else {
                                        // Otherwise show current page and 2 before & after
                                        pageNumber = pagination.currentPage - 2 + i;
                                    }

                                    const isCurrentPage = pageNumber === pagination.currentPage;

                                    return (
                                        <Button
                                            key={pageNumber}
                                            variant={isCurrentPage ? "primary" : "outline"}
                                            size="sm"
                                            onClick={() => pagination.onPageChange(pageNumber)}
                                            aria-current={isCurrentPage ? 'page' : undefined}
                                            className={`min-w-[40px] px-4 py-2 border ${isCurrentPage
                                                ? 'bg-blue-600 text-white border-blue-600 font-medium'
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:text-blue-600'
                                                }`}
                                        >
                                            {pageNumber}
                                        </Button>
                                    );
                                })}

                                {/* Next page */}
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => pagination.onPageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))}
                                    disabled={pagination.currentPage >= pagination.totalPages}
                                    className={`flex items-center px-3 py-2 border border-gray-300 bg-white ${pagination.currentPage >= pagination.totalPages ? 'opacity-50 cursor-not-allowed text-gray-400' : 'hover:bg-blue-50 text-blue-600'}`}
                                >
                                    <span className="sr-only">Trang sau</span>
                                    <ChevronRight className="h-5 w-5" />
                                </Button>
                            </nav>
                        </div>
                    </div>

                    {/* Mobile pagination */}
                    <div className="flex w-full items-center justify-between sm:hidden">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => pagination.onPageChange(Math.max(1, pagination.currentPage - 1))}
                            disabled={pagination.currentPage <= 1}
                            className={`flex items-center px-2 py-1 ${pagination.currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : 'text-blue-600'}`}
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Trước
                        </Button>
                        <div className="text-sm font-medium text-gray-700">
                            <span className="font-bold text-blue-600">{pagination.currentPage}</span> / <span className="font-medium">{pagination.totalPages}</span>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => pagination.onPageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))}
                            disabled={pagination.currentPage >= pagination.totalPages}
                            className={`flex items-center px-2 py-1 ${pagination.currentPage >= pagination.totalPages ? 'opacity-50 cursor-not-allowed' : 'text-blue-600'}`}
                        >
                            Tiếp
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                    </div>
                </div>
            )}
        </AdminCard>
    );
};

export default NewsListComponent;
