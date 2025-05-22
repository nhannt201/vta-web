'use client';

import React, { useState } from 'react';
import { cn } from '@/utils/cn';

interface SwitchProps {
    id?: string;
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    disabled?: boolean;
    className?: string;
    label?: string;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
    ({ id, checked = false, onCheckedChange, disabled = false, className, label }, ref) => {
        const [isChecked, setIsChecked] = useState(checked);

        // Cập nhật state khi prop checked thay đổi từ bên ngoài
        React.useEffect(() => {
            setIsChecked(checked);
        }, [checked]);

        const handleToggle = () => {
            if (disabled) return;

            const newValue = !isChecked;
            setIsChecked(newValue);
            onCheckedChange?.(newValue);
        };

        return (
            <button
                id={id}
                type="button"
                role="switch"
                aria-checked={checked ?? isChecked}
                disabled={disabled}
                onClick={handleToggle}
                ref={ref}
                className={cn(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    checked ?? isChecked ? "bg-blue-600" : "bg-gray-200",
                    disabled && "opacity-50 cursor-not-allowed",
                    className
                )}
            >
                <span
                    className={cn(
                        "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform",
                        checked ?? isChecked ? "translate-x-6" : "translate-x-1"
                    )}
                />
                {label && (
                    <span className="ml-3 text-sm">{label}</span>
                )}
            </button>
        );
    }
);

Switch.displayName = "Switch";

export { Switch };
