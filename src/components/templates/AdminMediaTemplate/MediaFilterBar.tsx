'use client';
import React from 'react';
import { Search, Grid, List, CheckSquare } from 'lucide-react';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';

interface MediaFilterBarProps {
    search: string;
    onSearchChange: (value: string) => void;
    viewType: 'grid' | 'list';
    onViewTypeChange: (viewType: 'grid' | 'list') => void;
    isSelectionMode: boolean;
    onToggleSelectionMode: () => void;
    onSelectAll?: () => void;
    selectedCount?: number;
}

const MediaFilterBar: React.FC<MediaFilterBarProps> = ({
    search,
    onSearchChange,
    viewType,
    onViewTypeChange,
    isSelectionMode,
    onToggleSelectionMode,
    onSelectAll,
    selectedCount = 0
}) => {
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onSearchChange(e.target.value);
    }; return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
            <div className="flex items-center gap-3">
                <div className="text-lg font-medium text-gray-700">
                    Thư viện media
                </div>

                {/* Selection mode toggle */}
                <Button
                    variant={isSelectionMode ? "primary" : "outline"}
                    size="small"
                    onClick={onToggleSelectionMode}
                    className="ml-2"
                >
                    <CheckSquare className="h-4 w-4 mr-1" />
                    {isSelectionMode ? 'Đang chọn' : 'Chọn nhiều'}
                </Button>

                {/* Select all button - only shown in selection mode */}
                {isSelectionMode && onSelectAll && (
                    <Button
                        variant="outline"
                        size="small"
                        onClick={onSelectAll}
                    >
                        {selectedCount > 0 ? `Đã chọn ${selectedCount}` : 'Chọn tất cả'}
                    </Button>
                )}
            </div>

            <div className="flex items-center gap-3">
                {/* Search input */}
                <div className="relative w-full sm:w-64">
                    <Input
                        id="media-search"
                        name="media-search"
                        placeholder="Tìm kiếm file..."
                        value={search}
                        onChange={handleSearchChange}
                        className="pl-10"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400" />
                    </div>
                </div>

                {/* View type toggle - moved after search and adjusted height */}
                <div className="flex h-10 rounded-md border border-gray-200 overflow-hidden">
                    <button
                        className={`flex items-center justify-center px-3 h-full ${viewType === 'grid' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-600'
                            }`}
                        onClick={() => onViewTypeChange('grid')}
                        title="Xem dạng lưới"
                    >
                        <Grid size={18} />
                    </button>
                    <button
                        className={`flex items-center justify-center px-3 h-full ${viewType === 'list' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-600'
                            }`}
                        onClick={() => onViewTypeChange('list')}
                        title="Xem dạng danh sách"
                    >
                        <List size={18} />
                    </button>
                </div>
            </div>
        </div>
    );

};

export default MediaFilterBar;
