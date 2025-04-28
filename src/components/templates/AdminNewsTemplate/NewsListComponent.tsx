'use client';
import React from 'react';
import AdminCard from '@/components/molecules/AdminCard';
import { NewsItem } from '@/types/news';
import Button from '@/components/atoms/Button';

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
                <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200">
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-gray-700">
                                Trang <span className="font-medium">{pagination.currentPage}</span> / <span className="font-medium">{pagination.totalPages}</span>
                            </p>
                        </div>
                        <div>
                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                {/* Previous page */}
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => pagination.onPageChange(Math.max(1, pagination.currentPage - 1))}
                                    disabled={pagination.currentPage <= 1}
                                    className={`rounded-l-md ${pagination.currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <span className="sr-only">Trang trước</span>
                                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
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
                                            className="rounded-none"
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
                                    className={`rounded-r-md ${pagination.currentPage >= pagination.totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <span className="sr-only">Trang sau</span>
                                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                    </svg>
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
                            className={pagination.currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''}
                        >
                            Trước
                        </Button>
                        <div className="text-sm text-gray-700">
                            <span className="font-medium">{pagination.currentPage}</span> / <span className="font-medium">{pagination.totalPages}</span>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => pagination.onPageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))}
                            disabled={pagination.currentPage >= pagination.totalPages}
                            className={pagination.currentPage >= pagination.totalPages ? 'opacity-50 cursor-not-allowed' : ''}
                        >
                            Tiếp
                        </Button>
                    </div>
                </div>
            )}
        </AdminCard>
    );
};

export default NewsListComponent;
