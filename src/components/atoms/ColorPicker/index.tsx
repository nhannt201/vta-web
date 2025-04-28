'use client';
import React, { useState, useEffect } from 'react';
import Input from '@/components/atoms/Input';

interface ColorPickerProps {
  value: string | null;
  onChange: (color: string | null) => void;
  onError?: (hasError: boolean) => void;
  className?: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  value,
  onChange,
  onError,
  className = '',
}) => {
  // State for the input field
  const [inputValue, setInputValue] = useState(value || '');
  // State for validation
  const [error, setError] = useState<string | undefined>(undefined);

  // Predefined colors for the palette
  const predefinedColors = [
    // Gray scale
    '#000000',
    '#333333',
    '#666666',
    '#999999',
    '#CCCCCC',
    '#FFFFFF',
    // Primary colors
    '#F44336',
    '#E91E63',
    '#9C27B0',
    '#673AB7',
    '#3F51B5',
    '#2196F3',
    '#03A9F4',
    '#00BCD4',
    '#009688',
    '#4CAF50',
    '#8BC34A',
    '#CDDC39',
    '#FFEB3B',
    '#FFC107',
    '#FF9800',
    '#FF5722',
    '#795548',
    '#607D8B',
  ];

  // Update input value when the external value changes
  useEffect(() => {
    setInputValue(value || '');
    setError(undefined);
  }, [value]);

  // Report error state up to parent when it changes
  useEffect(() => {
    if (onError) {
      onError(!!error);
    }
  }, [error, onError]);

  // Validate a hex color code
  const validateColor = (color: string): boolean => {
    if (!color) return true; // Empty string is valid (no color)
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    return hexRegex.test(color);
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // Automatically add # if user starts typing without it
    if (newValue && !newValue.startsWith('#')) {
      const correctedValue = `#${newValue}`;
      setInputValue(correctedValue);

      if (validateColor(correctedValue)) {
        setError(undefined);
        onChange(correctedValue);
      } else {
        setError('Mã màu không hợp lệ');
      }
      return;
    }

    if (!newValue) {
      setError(undefined);
      onChange(null);
    } else if (validateColor(newValue)) {
      setError(undefined);
      onChange(newValue);
    } else {
      setError('Mã màu không hợp lệ');
    }
  };

  // Handle blur event for final validation
  const handleBlur = () => {
    if (!inputValue) {
      onChange(null);
      setError(undefined);
      return;
    }

    // If missing #, add it
    let valueToValidate = inputValue;
    if (!valueToValidate.startsWith('#')) {
      valueToValidate = `#${valueToValidate}`;
      setInputValue(valueToValidate);
    }

    // Validate and update
    if (validateColor(valueToValidate)) {
      setError(undefined);
      onChange(valueToValidate);
    } else {
      setError('Mã màu không hợp lệ');
    }
  };

  // Handle selecting a color from the palette
  const handleColorSelect = (color: string) => {
    setInputValue(color);
    setError(undefined);
    onChange(color);
  };

  return (
    <div className={`${className}`}>
      {/* Color palette grid */}
      <div className="mb-3">
        <div className="grid grid-cols-6 gap-1.5 mb-3">
          {predefinedColors.map((color, index) => (
            <button
              key={index}
              type="button"
              className={`w-8 h-8 rounded border cursor-pointer transition-all hover:scale-110 ${
                color === inputValue
                  ? 'ring-2 ring-blue-500 border-blue-500'
                  : 'border-gray-300'
              }`}
              style={{ backgroundColor: color }}
              onClick={() => handleColorSelect(color)}
              title={color}
            />
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Chọn một màu có sẵn hoặc nhập mã màu hex bên dưới
        </p>
      </div>

      {/* Current color preview and input - stacked vertically */}
      <div className="space-y-2">
        {/* Color preview - full width and taller */}
        <div
          className="w-full h-8 rounded border border-gray-300 flex-shrink-0"
          style={{
            backgroundColor: validateColor(inputValue) ? inputValue : '#ffffff',
          }}
          title="Màu đã chọn"
        />

        {/* Color input field */}
        <div className="flex space-x-2">
          <Input
            id="color-input"
            name="color"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="Nhập mã màu (VD: #FF5733)"
            error={error}
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
