import React, { useState } from 'react';

import { format, isValid, parse } from 'date-fns';
import DateRangePicker from '../DateRangePicker';

interface DateInputProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onDateSelect?: (date: Date) => void;
    min?: string;
    max?: string;
    placeholder?: string;
    required?: boolean;
    error?: string;
    className?: string;
}

const DateInput: React.FC<DateInputProps> = ({
    label,
    name,
    value,
    onChange,
    onDateSelect,
    min,
    max,
    placeholder = 'Chọn ngày',
    required = false,
    error,
    className = '',
}) => {
    const [showPicker, setShowPicker] = useState(false);

    const handleDateChange = (date: Date | undefined) => {
        if (date && isValid(date)) {
            // Create a change event to simulate input change
            const formattedDate = format(date, 'yyyy-MM-dd');
            const syntheticEvent = {
                target: {
                    name,
                    value: formattedDate
                }
            } as React.ChangeEvent<HTMLInputElement>;

            onChange(syntheticEvent);

            if (onDateSelect) {
                onDateSelect(date);
            }
        }
    };

    const parseDate = (dateStr: string): Date | null => {
        // Try parsing the date string
        try {
            if (!dateStr) return null;
            const parsedDate = parse(dateStr, 'yyyy-MM-dd', new Date());
            return isValid(parsedDate) ? parsedDate : null;
        } catch (error) {
            return null;
        }
    };

    // Convert value to Date object for DateRangePicker
    const dateValue = parseDate(value);

    // Min/max dates
    const minDate = min ? parseDate(min) || undefined : undefined;
    const maxDate = max ? parseDate(max) || undefined : undefined;

    return (
        <div className={`${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>

            <div className="relative">
                {/* Use DateRangePicker for better date selection */}
                <DateRangePicker
                    mode="single"
                    startDate={dateValue || new Date()}
                    onChange={handleDateChange}
                    placeholder={placeholder}
                    className={`${error ? 'border-red-500' : ''}`}
                />
            </div>

            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export default DateInput;
