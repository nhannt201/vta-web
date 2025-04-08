import React, { forwardRef } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export interface IconInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  onClear?: () => void;
  showClearButton?: boolean;
  containerClassName?: string;
}

const IconInput = forwardRef<HTMLInputElement, IconInputProps>(
  (
    {
      icon,
      onClear,
      showClearButton = false,
      className = "",
      containerClassName = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div className={`relative ${containerClassName}`}>
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={`w-full pl-10 pr-10 border rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
          {...props}
        />
        {showClearButton && onClear && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={onClear}
          >
            <XMarkIcon className="h-5 w-5 text-gray-400" />
          </button>
        )}
      </div>
    );
  },
);

IconInput.displayName = "IconInput";

export default IconInput;
