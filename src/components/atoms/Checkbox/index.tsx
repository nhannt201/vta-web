import React from 'react';

interface CheckboxProps {
    id: string;
    name: string;
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    label?: React.ReactNode;
    disabled?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({
    id,
    name,
    checked = false,
    onChange,
    className = '',
    label,
    disabled = false,
}) => {
    return (
        <div className={`flex items-center ${className}`}>
            <input
                type="checkbox"
                id={id}
                name={name}
                checked={checked}
                onChange={onChange}
                disabled={disabled}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
            />
            {label && (
                <label htmlFor={id} className="ml-2 flex items-center text-sm text-gray-700 cursor-pointer">
                    {label}
                </label>
            )}
        </div>
    );
};

export default Checkbox;
