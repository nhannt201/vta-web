'use client';
import React from 'react';
import AdminCard from '@/components/molecules/AdminCard';
import AdminFilterCard from '@/components/molecules/AdminFilterCard';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import Pagination from '@/components/atoms/Pagination';

// Type for tag items
export interface TagItem {
    [key: string]: unknown;
    documentId: string;
    name: string;
    count?: number;
    createdAt?: string;
    updatedAt?: string;
}

interface TableColumn<T> {
    key: string;
    header: string;
    renderCell?: (item: T, index?: number) => React.ReactNode;
    width?: string;
}

interface SortOption {
    value: string;
    label: string;
}

interface TagListComponentProps {
    columns: TableColumn<TagItem>[];
    data: TagItem[];
    isLoading: boolean;
    emptyMessage: string;
    idField: keyof TagItem;
    searchTerm: string;
    onSearchChange: (value: string) => void;
    sortOption: string;
    onSortChange: (value: string) => void;
    pagination: {
        currentPage: number;
        totalPages: number;
        onPageChange: (page: number) => void;
    };
}

// Updated sort options with newest first as default
const SORT_OPTIONS: SortOption[] = [
    { value: 'newest', label: 'Mới nhất' },
    { value: 'oldest', label: 'Cũ nhất' },
    { value: 'name-asc', label: 'Tên (A-Z)' },
    { value: 'name-desc', label: 'Tên (Z-A)' },
];

const TagListComponent: React.FC<TagListComponentProps> = ({
    columns,
    data,
    isLoading,
    emptyMessage,
    idField,
    searchTerm,
    onSearchChange,
    sortOption,
    onSortChange,
    pagination,
}) => {
    return (
        <div className="space-y-6">
            {/* Filters */}
            <AdminFilterCard>
                <div className="lg:col-span-1">
                    <Input
                        id="search"
                        name="search"
                        label="Tìm kiếm"
                        placeholder="Tìm kiếm theo tên thẻ..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
                <div className="lg:col-span-1">
                    <Select
                        id="sort-options"
                        name="sort"
                        label="Sắp xếp"
                        value={sortOption}
                        onChange={(e) => onSortChange(e.target.value)}
                        options={SORT_OPTIONS}
                    />
                </div>
            </AdminFilterCard>

            {/* Data table */}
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
        </div>
    );
};

export default TagListComponent;
