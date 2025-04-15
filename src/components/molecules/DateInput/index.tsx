import React, { useState, useEffect, useRef } from 'react';
import { format, isValid, parse } from 'date-fns';
import { CalendarDaysIcon } from '@heroicons/react/24/outline';
import { formStyles } from '@/styles/formStyles';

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
    isBirthday?: boolean;
    icon?: React.ReactNode;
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
    isBirthday = false,
    icon = <CalendarDaysIcon className={formStyles.icon} />,
}) => {
    const [inputValue, setInputValue] = useState('');
    const [isFormatting, setIsFormatting] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // Initialize input value from props
    useEffect(() => {
        if (value) {
            const parsedDate = parseDate(value);
            if (parsedDate) {
                setInputValue(format(parsedDate, 'dd/MM/yyyy'));
            } else {
                setInputValue('');
            }
        } else {
            setInputValue('');
        }
    }, [value]);

    // Parse date string to Date object
    const parseDate = (dateStr: string): Date | null => {
        try {
            if (!dateStr) return null;

            // Handle ISO format from server (yyyy-MM-dd)
            if (dateStr.includes('-')) {
                const parsedDate = parse(dateStr, 'yyyy-MM-dd', new Date());
                return isValid(parsedDate) ? parsedDate : null;
            }

            // Handle display format (dd/MM/yyyy)
            const parsedDate = parse(dateStr, 'dd/MM/yyyy', new Date());
            return isValid(parsedDate) ? parsedDate : null;
        } catch (error) {
            return null;
        }
    };

    // Format and normalize date input as user types
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;

        // Only allow digits and separator characters
        const sanitized = rawValue.replace(/[^\d/]/g, '');

        // Auto-add separators as the user types
        let formatted = sanitized;
        if (sanitized.length > 2 && !sanitized.includes('/')) {
            formatted = sanitized.substring(0, 2) + '/' + sanitized.substring(2);
        }
        if (sanitized.length > 5 && sanitized.indexOf('/', 3) === -1) {
            formatted = formatted.substring(0, 5) + '/' + formatted.substring(5);
        }

        // Limit to maximum length of dd/MM/yyyy (10 chars)
        formatted = formatted.substring(0, 10);

        setInputValue(formatted);

        // Try to parse and validate the input
        try {
            if (formatted.length === 10) { // Only validate complete dates
                const parsedDate = parse(formatted, 'dd/MM/yyyy', new Date());

                if (isValid(parsedDate)) {
                    // Convert to ISO format for the form value
                    const formattedIsoDate = format(parsedDate, 'yyyy-MM-dd');

                    // Create synthetic event with ISO formatted date
                    const syntheticEvent = {
                        target: {
                            name,
                            value: formattedIsoDate
                        }
                    } as React.ChangeEvent<HTMLInputElement>;

                    onChange(syntheticEvent);

                    if (onDateSelect) {
                        onDateSelect(parsedDate);
                    }
                }
            }
        } catch (error) {
            // If parsing fails, just keep the current input value
        }
    };

    // Format the date correctly when input loses focus
    const handleBlur = () => {
        // Skip if we're in the middle of formatting to prevent infinite loops
        if (isFormatting) return;

        try {
            // Handle various input formats
            const possibleFormats = ['dd/MM/yyyy', 'dd/MM/yy', 'd/M/yyyy', 'd/M/yy'];
            let parsedDate: Date | null = null;

            for (const dateFormat of possibleFormats) {
                try {
                    const attemptParse = parse(inputValue, dateFormat, new Date());
                    if (isValid(attemptParse)) {
                        parsedDate = attemptParse;
                        break;
                    }
                } catch {
                    continue;
                }
            }

            // If we have a valid date, format it nicely
            if (parsedDate && isValid(parsedDate)) {
                setIsFormatting(true);

                // Format for display
                const formattedDisplay = format(parsedDate, 'dd/MM/yyyy');
                setInputValue(formattedDisplay);

                // Format for form value (ISO)
                const formattedIso = format(parsedDate, 'yyyy-MM-dd');

                // Create synthetic event with ISO formatted date
                const syntheticEvent = {
                    target: {
                        name,
                        value: formattedIso
                    }
                } as React.ChangeEvent<HTMLInputElement>;

                onChange(syntheticEvent);

                if (onDateSelect) {
                    onDateSelect(parsedDate);
                }

                setIsFormatting(false);
            } else if (inputValue.trim() === '') {
                // Clear the field if empty
                const syntheticEvent = {
                    target: {
                        name,
                        value: ''
                    }
                } as React.ChangeEvent<HTMLInputElement>;

                onChange(syntheticEvent);
            }
        } catch (error) {
            setIsFormatting(false);
            // If anything goes wrong, keep the current input
        }
    };

    // Handle keydown for better UX
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // If user presses Enter, trigger blur to format the date
        if (e.key === 'Enter') {
            inputRef.current?.blur();
        }
    };

    return (
        <div className={`${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>

            <div className="relative">
                {icon && <div className={formStyles.iconContainer}>{icon}</div>}
                <input
                    ref={inputRef}
                    type="text"
                    name={name}
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    placeholder={isBirthday ? "DD/MM/YYYY" : placeholder}
                    className={`${formStyles.input} ${icon ? 'pl-10' : ''} ${error ? 'border-red-500' : ''}`}
                    autoComplete="off"
                />
            </div>

            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export default DateInput;
