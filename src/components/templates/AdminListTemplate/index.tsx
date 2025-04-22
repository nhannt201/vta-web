'use client';
import React, { useState, useMemo, ReactNode } from 'react';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import AdminFilterCard from '@/components/molecules/AdminFilterCard';
import AdminCard from '@/components/molecules/AdminCard';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';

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
}

export interface SortOption {
    value: string;
    label: string;
}

export interface TableColumn {
    key: string;
    header: string;
    renderCell?: (item: any, index?: number) => ReactNode;
    width?: string;
}

export interface TableAction {
    icon: ReactNode;
    label: string;
    color: string;
    hoverColor: string;
    href?: (id: string | number) => string;
    onClick?: (id: string | number) => void;
}

export interface AdminListTemplateProps {
    title: string;
    headerActions?: ActionButton[];
    filterOptions?: FilterOption[];
    sortOptions?: SortOption[];
    defaultSortOption?: string;
    columns: TableColumn[];
    data: any[];
    tableActions?: TableAction[];
    idField?: string;
    emptyMessage?: string;
}

const AdminListTemplate: React.FC<AdminListTemplateProps> = ({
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
}) => {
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
                let valueA = a[field];
                let valueB = b[field];

                // Handle date comparison
                if (valueA instanceof Date && valueB instanceof Date) {
                    valueA = valueA.getTime();
                    valueB = valueB.getTime();
                } else if (typeof valueA === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(valueA)) {
                    // Handle date strings in format DD/MM/YYYY
                    const partsA = valueA.split('/');
                    const partsB = valueB.split('/');
                    valueA = new Date(`${partsA[1]}/${partsA[0]}/${partsA[2]}`).getTime();
                    valueB = new Date(`${partsB[1]}/${partsB[0]}/${partsB[2]}`).getTime();
                }

                if (direction === 'asc') {
                    return valueA > valueB ? 1 : -1;
                } else {
                    return valueA < valueB ? 1 : -1;
                }
            });
        }

        return result;
    }, [data, filters, sortBy, filterOptions]);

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
                                {columns.map(column => (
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
                                    <tr key={item[idField] || index} className="hover:bg-gray-50 transition-colors">
                                        {columns.map(column => (
                                            <td
                                                key={`${item[idField]}-${column.key}`}
                                                className={`px-6 py-4 whitespace-nowrap ${column.key === 'actions' ? 'text-right' : ''
                                                    }`}
                                            >
                                                {column.renderCell ? (
                                                    column.renderCell(item, index)
                                                ) : (
                                                    <div className="text-sm text-gray-900">{item[column.key]}</div>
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
            </AdminCard>
        </div>
    );
};

export default AdminListTemplate;
