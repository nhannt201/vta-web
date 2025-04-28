'use client';
import React from 'react';
import AdminCard from '@/components/molecules/AdminCard';
import { NewsItem } from '@/types/news';
import Pagination from '@/components/atoms/Pagination';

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
            
            {/* Use the new Pagination component */}
            {pagination && <Pagination {...pagination} />}
        </AdminCard>
    );
};

export default NewsListComponent;
