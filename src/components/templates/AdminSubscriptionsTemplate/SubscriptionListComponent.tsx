'use client';
import React from 'react';
import AdminCard from '@/components/molecules/AdminCard';
import { Subscription } from '@/types/subscription';
import Pagination from '@/components/atoms/Pagination';

// Type for subscription items with index
type SubscriptionWithIndex = Subscription & { [key: string]: unknown };

interface TableColumn<T> {
    key: string;
    header: string;
    renderCell?: (item: T, index?: number) => React.ReactNode;
    width?: string;
}

interface SubscriptionListComponentProps {
    columns: TableColumn<SubscriptionWithIndex>[];
    data: SubscriptionWithIndex[];
    isLoading: boolean;
    emptyMessage: string;
    idField: keyof SubscriptionWithIndex;
    pagination: {
        currentPage: number;
        totalPages: number;
        onPageChange: (page: number) => void;
    };
}

const SubscriptionListComponent: React.FC<SubscriptionListComponentProps> = ({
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
                                <td colSpan={columns.length} className="px-6 py-4 text-center">
                                    <div className="flex justify-center">
                                        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
                                    </div>
                                </td>
                            </tr>
                        ) : data.length > 0 ? (
                            data.map((item, index) => (
                                <tr key={item[idField] as string | number}>
                                    {columns.map(column => (
                                        <td
                                            key={`${item[idField]}-${column.key}`}
                                            className={`px-6 py-4 whitespace-nowrap text-sm ${column.key === 'actions' ? 'text-right' : 'text-gray-900'
                                                }`}
                                        >
                                            {column.renderCell ? column.renderCell(item, index) : item[column.key] as React.ReactNode}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-4 text-center text-gray-500">
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>            {/* Pagination Component */}
            {pagination && pagination.totalPages > 0 && (
                <Pagination
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    onPageChange={pagination.onPageChange}
                />
            )}
        </AdminCard>
    );
};

export default SubscriptionListComponent;
