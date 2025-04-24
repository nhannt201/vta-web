'use client';
import React, { useState, useMemo, ReactNode } from 'react';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import AdminFilterCard from '@/components/molecules/AdminFilterCard';
import AdminCard from '@/components/molecules/AdminCard';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';

// Type definitions
export interface ActionButton {
    label: string;
    icon?: ReactNode;
    href?: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'text';
    onClick?: () => void;
}

export interface FilterOption {
    id: string;
    name: string;
    label: string;
    type: 'search' | 'select';
    placeholder?: string;
    options?: Array<{ value: string; label: string }>;
    defaultValue?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export interface SortOption {
    value: string;
    label: string;
}

export interface DataItem {
    [key: string]: unknown;
    id?: string | number;
}

export interface TableColumn<T> {
    key: string;
    header: string;
    renderCell?: (item: T, index?: number) => ReactNode;
    width?: string;
}

export interface TableAction<T> {
    icon: ReactNode;
    label: string;
    color: string;
    hoverColor: string;
    href?: (item: T) => string;
    onClick?: (item: T) => void;
}

export interface AdminListTemplateProps<T> {
    title: string;
    headerActions?: ActionButton[];
    filterOptions?: FilterOption[];
    sortOptions?: SortOption[];
    defaultSortOption?: string;
    onSortChange?: (sortOption: string) => void;
    columns: TableColumn<T>[];
    data: T[];
    tableActions?: TableAction<T>[];
    idField?: keyof T;
    emptyMessage?: string;
    isLoading?: boolean;
    pagination?: {
        currentPage: number;
        totalPages: number;
        onPageChange: (page: number) => void;
    }

}

function AdminListTemplate<T extends DataItem>({
    title,
    headerActions = [],
    filterOptions = [],
    sortOptions = [],
    defaultSortOption = '',
    columns,
    data,
    tableActions = [],
    idField = 'id',
    emptyMessage = 'Không tìm thấy dữ liệu phù hợp'
}: AdminListTemplateProps<T>) {
    // State for filters and sorting
    const [filters, setFilters] = useState<Record<string, string>>(() => {
        // Initialize with default values
        const initialFilters: Record<string, string> = {};
        filterOptions.forEach(option => {
            initialFilters[option.id] = option.defaultValue || (option.type === 'select' && option.options?.length ? option.options[0].value : '');
        });
        return initialFilters;
    });

    const [sortBy, setSortBy] = useState<string>(defaultSortOption || (sortOptions.length > 0 ? sortOptions[0].value : ''));

    // Handle filter change
    const handleFilterChange = (id: string, value: string) => {
        setFilters(prev => ({ ...prev, [id]: value }));
    };

    // Apply filters and sorting to data
    const filteredData = useMemo(() => {
        let result = [...data];

        // Apply filters
        Object.entries(filters).forEach(([filterId, value]) => {
            if (!value) return;

            const filterOption = filterOptions.find(opt => opt.id === filterId);
            if (!filterOption) return;

            if (filterOption.type === 'search' && value.trim() !== '') {
                const searchTerm = value.toLowerCase();
                result = result.filter(item => {
                    // Basic search across all string properties
                    return Object.values(item).some(val =>
                        typeof val === 'string' && val.toLowerCase().includes(searchTerm)
                    );
                });
            } else if (filterOption.type === 'select' && value !== 'all') {
                // Apply select filter - assuming the value matches a property or
                // can be handled through a custom filter function
                result = result.filter(item => {
                    const itemValue = item[filterId];
                    // Handle array values (e.g. categories, tags)
                    if (Array.isArray(itemValue)) {
                        return itemValue.includes(value);
                    }
                    return itemValue === value;
                });
            }
        });

        // Apply sorting
        if (sortBy) {
            const [field, direction] = sortBy.split('-');
            result.sort((a, b) => {
                let valueA = a[field] as string | number | Date | unknown[];
                let valueB = b[field] as string | number | Date | unknown[];

                // Handle date comparison
                if (valueA instanceof Date && valueB instanceof Date) {
                    valueA = valueA.getTime();
                    valueB = valueB.getTime();
                } else if (typeof valueA === 'string' && typeof valueB === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(valueA)) {
                    // Handle date strings in format DD/MM/YYYY
                    const partsA = valueA.split('/');
                    const partsB = valueB.split('/');
                    valueA = new Date(`${partsA[1]}/${partsA[0]}/${partsA[2]}`).getTime();
                    valueB = new Date(`${partsB[1]}/${partsB[0]}/${partsB[2]}`).getTime();
                }

                // Ensure we're comparing comparable types
                if (typeof valueA === 'string' && typeof valueB === 'string') {
                    return direction === 'asc'
                        ? valueA.localeCompare(valueB)
                        : valueB.localeCompare(valueA);
                }

                // Fallback to basic comparison (works for numbers)
                if (direction === 'asc') {
                    return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
                } else {
                    return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
                }
            });
        }

        return result;
    }, [data, filters, sortBy, filterOptions]);

    // Check if we need to add an actions column
    const effectiveColumns = useMemo(() => {
        if (tableActions.length === 0 || columns.some(col => col.key === 'actions')) {
            return columns;
        }

        // Add actions column if tableActions are provided and no actions column exists
        return [
            ...columns,
            {
                key: 'actions',
                header: 'Thao tác',
                width: '150px',
                renderCell: (item: T) => (
                    <div className="flex justify-end space-x-2">
                        {tableActions.map((action, idx) => {
                            const handleClick = action.onClick
                                ? () => action.onClick?.(item)
                                : undefined;

                            return (
                                <button
                                    key={idx}
                                    onClick={handleClick}
                                    className={`text-${action.color} hover:text-${action.hoverColor} p-1`}
                                    title={action.label}
                                >
                                    {action.icon}
                                </button>
                            );
                        })}
                    </div>
                )
            }
        ];
    }, [columns, tableActions]);

    return (
        <div className="space-y-6">
            {/* Header section */}
            <AdminPageHeader
                title={title}
                actionButtons={headerActions}
            />

            {/* Filters */}
            {(filterOptions.length > 0 || sortOptions.length > 0) && (
                <AdminFilterCard>
                    {/* Render search and filter options */}
                    {filterOptions.map(option => (
                        <div key={option.id}>
                            {option.type === 'search' ? (
                                <>
                                    <label htmlFor={option.id} className="block text-sm font-medium text-gray-700 mb-1">
                                        {option.label}
                                    </label>
                                    <div className="relative">
                                        <Input
                                            id={option.id}
                                            name={option.id}
                                            placeholder={option.placeholder}
                                            value={filters[option.id] || ''}
                                            onChange={e => handleFilterChange(option.id, e.target.value)}
                                        />
                                    </div>
                                </>
                            ) : option.type === 'select' && option.options ? (
                                <Select
                                    id={option.id}
                                    name={option.id}
                                    label={option.label}
                                    value={filters[option.id] || ''}
                                    onChange={e => handleFilterChange(option.id, e.target.value)}
                                    options={option.options}
                                />
                            ) : null}
                        </div>
                    ))}

                    {/* Sort options */}
                    {sortOptions.length > 0 && (
                        <div>
                            <Select
                                id="sortBy"
                                name="sortBy"
                                label="Sắp xếp theo"
                                value={sortBy}
                                onChange={e => setSortBy(e.target.value)}
                                options={sortOptions}
                            />
                        </div>
                    )}
                </AdminFilterCard>
            )}

            {/* Data table */}
            <AdminCard noPadding>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                {effectiveColumns.map(column => (
                                    <th
                                        key={column.key}
                                        scope="col"
                                        className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.key === 'actions' ? 'text-right' : ''
                                            }`}
                                        style={column.width ? { width: column.width } : undefined}
                                    >
                                        {column.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredData.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <tr key={String(item[idField] || index)} className="hover:bg-gray-50 transition-colors">
                                        {effectiveColumns.map(column => (
                                            <td
                                                key={`${String(item[idField] || index)}-${column.key}`}
                                                className={`px-6 py-4 whitespace-nowrap ${column.key === 'actions' ? 'text-right' : ''
                                                    }`}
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
                                    <td colSpan={effectiveColumns.length} className="px-6 py-4 text-center text-sm text-gray-500">
                                        {emptyMessage}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </AdminCard>
        </div>
    );
}

export default AdminListTemplate;
