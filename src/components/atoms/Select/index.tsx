import React, { useState, SelectHTMLAttributes } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
    id: string;
    name: string;
    label?: string;
    options: SelectOption[];
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    className?: string;
    error?: string;
    required?: boolean;
    placeholder?: string;
}

const Select: React.FC<SelectProps> = ({
    id,
    name,
    label,
    options,
    value,
    onChange,
    className = '',
    error,
    required = false,
    placeholder,
    ...rest
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const baseStyle =
        'w-full h-10 px-4 pr-10 py-2 border appearance-none rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition';
    const errorStyle = error ? 'border-red-500' : 'border-gray-300';

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}            <div className="relative">
                <select
                    id={id}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={`${baseStyle} ${errorStyle} ${className}`}
                    required={required}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setIsOpen(false)}
                    {...rest}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <ChevronDownIcon className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
                </div>
            </div>
            {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default Select;
