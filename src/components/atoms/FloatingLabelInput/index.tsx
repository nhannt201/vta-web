'use client';
import React, { useState, useEffect } from 'react';

interface FloatingLabelInputProps {
    id: string;
    name: string;
    type?: string;
    label: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    className?: string;
    required?: boolean;
    error?: string;
    disabled?: boolean;
    placeholder?: string;
    autoComplete?: string;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
}

const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
    id,
    name,
    type = 'text',
    label,
    value = '',
    onChange,
    onBlur,
    className = '',
    required = false,
    error,
    disabled = false,
    placeholder = ' ',
    autoComplete,
    icon,
    iconPosition = 'right',
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);

    // Update hasValue when value prop changes
    useEffect(() => {
        setHasValue(!!value);
    }, [value]);

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        if (onBlur) {
            onBlur(e);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setHasValue(!!e.target.value);
        if (onChange) {
            onChange(e);
        }
    };

    return (
        <div className="relative w-full">
            <div className={`relative ${icon && iconPosition === 'left' ? 'pl-10' : ''}`}>
                <input
                    id={id}
                    name={name}
                    type={type}
                    value={value}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    autoComplete={autoComplete}
                    className={`
            peer
            block
            w-full
            border
            ${error ? 'border-red-500' : 'border-gray-300'}
            rounded-lg
            bg-transparent
            px-4
            py-2.5
            text-gray-900
            focus:border-blue-600
            focus:outline-none
            focus:ring-0
            disabled:bg-gray-100
            disabled:text-gray-400
            ${icon && iconPosition === 'right' ? 'pr-10' : ''}
            ${className}
          `}
                />

                <label
                    htmlFor={id}
                    className={`
            absolute
            top-0
            left-0
            z-10
            origin-[0]
            transform
            px-4
            py-2.5
            text-gray-500
            duration-200
            ${(isFocused || hasValue) ?
                            'translate-y-[-1.25rem] translate-x-[0.15rem] scale-[0.85] bg-white px-1 text-blue-600' :
                            'translate-y-0 peer-focus:translate-y-[-1.25rem] peer-focus:translate-x-[0.15rem] peer-focus:scale-[0.85] peer-focus:bg-white peer-focus:px-1 peer-focus:text-blue-600'}
            ${error ? '!text-red-500' : ''}
            ${disabled ? 'text-gray-400' : ''}
            ${icon && iconPosition === 'left' ? 'left-10' : 'left-0'}
          `}
                >
                    {label}{required && <span className="text-red-500 ml-1">*</span>}
                </label>

                {icon && (
                    <div
                        className={`
              absolute 
              ${iconPosition === 'left' ? 'left-3' : 'right-3'} 
              top-1/2 
              -translate-y-1/2 
              text-gray-400
            `}
                    >
                        {icon}
                    </div>
                )}
            </div>

            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

export default FloatingLabelInput;
