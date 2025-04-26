import React from 'react';

interface TextAreaProps {
    id: string;
    name: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    className?: string;
    required?: boolean;
    error?: string;
    label?: string;
    rows?: number;
    readOnly?: boolean;
    maxLength?: number;
}

const TextArea = ({
    id,
    name,
    placeholder,
    value,
    onChange,
    className = '',
    required = false,
    error,
    label,
    rows = 3,
    readOnly = false,
    maxLength,
}: TextAreaProps) => {
    const baseStyle =
        'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition';
    const errorStyle = error ? 'border-red-500' : 'border-gray-300';
    const readOnlyStyle = readOnly ? 'bg-gray-100 cursor-not-allowed' : '';

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <div className="relative">
                <textarea
                    id={id}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={`${baseStyle} ${errorStyle} ${readOnlyStyle} ${className}`}
                    required={required}
                    rows={rows}
                    readOnly={readOnly}
                    maxLength={maxLength}
                />
            </div>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
            {maxLength && value !== undefined && (
                <p className="mt-1 text-sm text-gray-500 text-right">
                    {value.length}/{maxLength}
                </p>
            )}
        </div>
    );
};

export default TextArea;
