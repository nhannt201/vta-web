'use client';
import React, { useState } from 'react';
import { SubscriptionFilters } from '@/types/subscription';
import AdminFilterCard from '@/components/molecules/AdminFilterCard';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';
import { format, isSameDay } from 'date-fns';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';

// Sort options
const SORT_OPTIONS = [
    { value: 'subscribedAt:desc', label: 'Mới nhất' },
    { value: 'subscribedAt:asc', label: 'Cũ nhất' },
    { value: 'email:asc', label: 'Email A-Z' },
    { value: 'email:desc', label: 'Email Z-A' },
];

// Status options
const STATUS_OPTIONS = [
    { value: '', label: 'Tất cả' },
    { value: 'true', label: 'Đang hoạt động' },
    { value: 'false', label: 'Đã hủy' },
];

interface AdminSubscriptionFiltersProps {
    filters: SubscriptionFilters;
    onChange: (filters: SubscriptionFilters) => void;
}

const AdminSubscriptionFilters: React.FC<AdminSubscriptionFiltersProps> = ({
    filters,
    onChange,
}) => {    // Local state for form inputs
    const [searchTerm, setSearchTerm] = useState(filters.searchTerm || '');
    const [startDate, setStartDate] = useState<Date | undefined>(
        filters.dateFrom ? new Date(filters.dateFrom) : undefined
    );
    const [endDate, setEndDate] = useState<Date | undefined>(
        filters.dateTo ? new Date(filters.dateTo) : undefined
    );    // Handle filter change
    const handleFilterChange = <T extends SubscriptionFilters[keyof SubscriptionFilters]>(
        key: keyof SubscriptionFilters, 
        value: T
    ) => {
        onChange({
            ...filters,
            [key]: value,
        });
    };

    // Handle search form submission
    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleFilterChange('searchTerm', searchTerm);
    };    // Handle date range change
    const handleDateChange = (start: Date | undefined, end: Date | undefined) => {
        onChange({
            ...filters,
            dateFrom: start ? format(start, 'yyyy-MM-dd') : undefined,
            dateTo: end ? format(end, 'yyyy-MM-dd') : undefined,
        });
    };    // Handle reset filters
    const handleResetFilters = () => {
        setSearchTerm('');
        setStartDate(undefined);
        setEndDate(undefined);
        onChange({
            searchTerm: '',
            active: undefined,
            source: undefined,
            dateFrom: undefined,
            dateTo: undefined,
            sort: 'subscribedAt:desc',
        });
    };

    return (
        <AdminFilterCard>            {/* Search Filter */}
            <div>
                <form onSubmit={handleSearchSubmit} className="relative">
                    <Input
                        id="search-subscription"
                        name="search-subscription"
                        type="text"
                        placeholder="Tìm theo email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                    />
                    <button
                        type="submit"
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-gray-700"
                    >
                        <MagnifyingGlassIcon className="w-5 h-5" />
                    </button>
                </form>
            </div>

            {/* Status Filter */}
            <div>                <Select
                id="status-filter"
                name="status-filter"
                placeholder="Trạng thái"
                options={STATUS_OPTIONS}
                value={filters.active !== undefined ? filters.active.toString() : ''}
                onChange={(e) => {
                    const value = e.target.value;
                    const active = value === 'true' ? true : value === 'false' ? false : undefined;
                    handleFilterChange('active', active);
                }}
            />
            </div>

            {/* Sort Filter */}
            <div>
                <Select
                    id="sort-filter"
                    name="sort-filter"
                    placeholder="Sắp xếp theo"
                    options={SORT_OPTIONS}
                    value={filters.sort || 'subscribedAt:desc'}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                />
            </div>            {/* Date Range Filter */}            <div className="md:col-span-2">
                <div className="flex flex-col space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Thời gian đăng ký
                    </label>
                    
                    <div className="flex items-center space-x-2 mb-2">
                        <Button
                            variant={!startDate && !endDate ? "primary" : "outline"}
                            size="sm"
                            onClick={() => {
                                setStartDate(undefined);
                                setEndDate(undefined);
                                handleDateChange(undefined, undefined);
                            }}
                        >
                            Tất cả
                        </Button>
                        <Button
                            variant={startDate && !isSameDay(startDate, new Date(new Date().setDate(new Date().getDate() - 7))) ? "outline" : "primary"}
                            size="sm"
                            onClick={() => {
                                const start = new Date(new Date().setDate(new Date().getDate() - 7));
                                const end = new Date();
                                setStartDate(start);
                                setEndDate(end);
                                handleDateChange(start, end);
                            }}
                        >
                            7 ngày qua
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                const start = new Date(new Date().setDate(new Date().getDate() - 30));
                                const end = new Date();
                                setStartDate(start);
                                setEndDate(end);
                                handleDateChange(start, end);
                            }}
                        >
                            30 ngày qua
                        </Button>
                    </div>
                    
                    <DateRangePicker
                        startDate={startDate || new Date()}
                        endDate={endDate || new Date(new Date().setDate(new Date().getDate() + 7))}
                        onChange={(start, end) => {
                            setStartDate(start);
                            setEndDate(end);
                            handleDateChange(start, end);
                        }}
                        placeholder="Chọn khoảng thời gian"
                        startPlaceholder="Từ ngày"
                        endPlaceholder="Đến ngày"
                        mode="range"
                        showFloatingLabel={false}
                    />
                </div>
            </div>

            {/* Reset Button */}
            <div className="md:col-span-3 flex justify-end">
                <Button variant="outline" onClick={handleResetFilters}>
                    Đặt lại bộ lọc
                </Button>
            </div>
        </AdminFilterCard>
    );
};

export default AdminSubscriptionFilters;
