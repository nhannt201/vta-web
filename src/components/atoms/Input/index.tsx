import React, { useState } from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

interface InputProps {
  id: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  required?: boolean;
  error?: string;
  label?: string;
  min?: string | number;
  max?: string | number;
  maxLength?: number;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  readOnly?: boolean;
  autoComplete?: string;
}

const Input = ({
  id,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  required = false,
  error,
  label,
  min,
  max,
  maxLength,
  onKeyDown,
  readOnly = false,
  autoComplete,
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const baseStyle =
    'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition';
  const errorStyle = error ? 'border-red-500' : 'border-gray-300';
  const readOnlyStyle = readOnly ? 'bg-gray-100 cursor-not-allowed' : '';

  // Xác định kiểu input thực tế dựa trên trạng thái hiển thị mật khẩu
  const actualType = type === 'password' && showPassword ? 'text' : type;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {' '}
        <input
          id={id}
          name={name}
          type={actualType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${baseStyle} ${errorStyle} ${readOnlyStyle} ${className} ${type === 'password' ? 'pr-10' : ''}`}
          required={required}
          min={min}
          max={max}
          maxLength={maxLength}
          onKeyDown={onKeyDown}
          readOnly={readOnly}
          autoComplete={autoComplete}
        />
        {type === 'password' && !readOnly && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:text-blue-500 focus:outline-none"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOffIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <EyeIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
