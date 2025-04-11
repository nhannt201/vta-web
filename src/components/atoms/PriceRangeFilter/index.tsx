'use client';
import React from 'react';
import PriceRangeSlider from '@/components/atoms/PriceRangeSlider';
import { formatCurrency } from '@/utils/formatCurrency';

interface PriceRangeFilterProps {
    value: [number, number];
    onChange: (value: [number, number]) => void;
    min: number;
    max: number;
    onReset: () => void;
}

const PriceRangeFilter: React.FC<PriceRangeFilterProps> = ({
    value,
    onChange,
    min,
    max,
    onReset,
}) => {
    return (
        <>
            <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-gray-500">Chọn khoảng giá</span>
                <button
                    onClick={e => {
                        e.stopPropagation();
                        onReset();
                    }}
                    className="text-xs text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    title="Đặt lại khoảng giá"
                >
                    Đặt lại
                </button>
            </div>
            <div className="px-2">
                <PriceRangeSlider
                    min={min}
                    max={max}
                    value={value}
                    onChange={onChange}
                />
                <div className="flex justify-between text-sm mt-1">
                    <span>{formatCurrency(value[0])}</span>
                    <span>{formatCurrency(value[1])}</span>
                </div>
            </div>
        </>
    );
};

export default PriceRangeFilter;
