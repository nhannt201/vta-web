import React from 'react';

interface InputProps {
  id: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  required?: boolean;
  error?: string;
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
}: InputProps) => {
  const baseStyle =
    'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition';
  const errorStyle = error ? 'border-red-500' : 'border-gray-300';

  return (
    <div className="w-full">
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`${baseStyle} ${errorStyle} ${className}`}
        required={required}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
