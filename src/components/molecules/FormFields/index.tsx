import React from 'react';
import { formStyles } from '@/styles/formStyles';
import {
    UserIcon,
    PhoneIcon,
    EnvelopeIcon,
    CalendarDaysIcon,
    MapPinIcon,
    GlobeAltIcon,
    IdentificationIcon,
    BuildingOfficeIcon
} from '@heroicons/react/24/outline';

interface TextFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    required?: boolean;
    error?: string;
    icon?: React.ReactNode;
    type?: string;
    className?: string;
}

interface SelectFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
    required?: boolean;
    error?: string;
    icon?: React.ReactNode;
    className?: string;
}

interface RadioFieldProps {
    label: string;
    name: string;
    value: string;
    options: { value: string; label: string }[];
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    error?: string;
    className?: string;
}

interface TextareaFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
    required?: boolean;
    error?: string;
    className?: string;
    rows?: number;
}

export const TextField: React.FC<TextFieldProps> = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    required = false,
    error,
    icon,
    type = 'text',
    className = '',
}) => {
    return (
        <div className={`${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
                {icon && <div className={formStyles.iconContainer}>{icon}</div>}
                <input
                    type={type}
                    name={name}
                    className={`${formStyles.input} ${icon ? 'pl-10' : ''} ${error ? 'border-red-500' : ''}`}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            </div>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export const SelectField: React.FC<SelectFieldProps> = ({
    label,
    name,
    value,
    onChange,
    options,
    required = false,
    error,
    icon,
    className = '',
}) => {
    return (
        <div className={`${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
                {icon && <div className={formStyles.iconContainer}>{icon}</div>}
                <select
                    name={name}
                    className={`${formStyles.select} ${icon ? 'pl-10' : ''} ${error ? 'border-red-500' : ''}`}
                    value={value}
                    onChange={onChange}
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export const RadioField: React.FC<RadioFieldProps> = ({
    label,
    name,
    value,
    onChange,
    options,
    required = false,
    error,
    className = '',
}) => {
    return (
        <div className={`${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="flex gap-5">
                {options.map((option) => (
                    <label key={option.value} className="flex items-center">
                        <input
                            type="radio"
                            name={name}
                            className="h-4 w-4 text-blue-600"
                            value={option.value}
                            checked={value === option.value}
                            onChange={onChange}
                        />
                        <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                    </label>
                ))}
            </div>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export const TextareaField: React.FC<TextareaFieldProps> = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    required = false,
    error,
    className = '',
    rows = 3,
}) => {
    return (
        <div className={`${className}`}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <textarea
                name={name}
                rows={rows}
                className={`${formStyles.input} min-h-[80px] ${error ? 'border-red-500' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

// Common icon exports
export const commonIcons = {
    user: <UserIcon className={formStyles.icon} />,
    phone: <PhoneIcon className={formStyles.icon} />,
    email: <EnvelopeIcon className={formStyles.icon} />,
    calendar: <CalendarDaysIcon className={formStyles.icon} />,
    location: <MapPinIcon className={formStyles.icon} />,
    globe: <GlobeAltIcon className={formStyles.icon} />,
    id: <IdentificationIcon className={formStyles.icon} />,
    building: <BuildingOfficeIcon className={formStyles.icon} />
};
