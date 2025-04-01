import React, { useState, useEffect } from "react";
import { CurrencyDollarIcon } from "@heroicons/react/24/outline";

interface PriceRangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (range: [number, number]) => void;
  step?: number;
  className?: string;
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
  step = 100000,
  className = "",
}) => {
  const [minVal, setMinVal] = useState(value[0]);
  const [maxVal, setMaxVal] = useState(value[1]);

  useEffect(() => {
    setMinVal(value[0]);
    setMaxVal(value[1]);
  }, [value]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMinVal = Number(e.target.value);
    if (newMinVal < maxVal) {
      setMinVal(newMinVal);
      onChange([newMinVal, maxVal]);
    }
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMaxVal = Number(e.target.value);
    if (newMaxVal > minVal) {
      setMaxVal(newMaxVal);
      onChange([minVal, newMaxVal]);
    }
  };

  const getProgressStyle = () => {
    const minPercent = ((minVal - min) / (max - min)) * 100;
    const maxPercent = ((maxVal - min) / (max - min)) * 100;

    return {
      left: `${minPercent}%`,
      width: `${maxPercent - minPercent}%`,
    };
  };

  // Hiển thị giá theo định dạng tiền tệ
  const formatCurrency = (value: number) => {
    return value.toLocaleString("vi-VN");
  };

  return (
    <div className={`${className}`}>
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700 flex items-center">
            <CurrencyDollarIcon className="h-4 w-4 mr-1 text-blue-500" />
            Khoảng giá
          </span>
        </div>
        <div className="flex justify-between mb-2 text-xs text-gray-500">
          <span>{formatCurrency(minVal)}₫</span>
          <span>{formatCurrency(maxVal)}₫</span>
        </div>
      </div>

      <div className="relative h-2 mb-6">
        {/* Track background */}
        <div className="absolute w-full h-1 bg-gray-200 rounded top-1/2 transform -translate-y-1/2"></div>

        {/* Selected range */}
        <div
          className="absolute h-1 bg-blue-500 rounded top-1/2 transform -translate-y-1/2"
          style={getProgressStyle()}
        ></div>

        {/* Min thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={minVal}
          step={step}
          onChange={handleMinChange}
          className="absolute w-full h-2 appearance-none bg-transparent pointer-events-auto cursor-pointer z-10"
          style={{
            // Custom thumb appearance
            WebkitAppearance: "none",
            background: "transparent",
          }}
        />

        {/* Max thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={maxVal}
          step={step}
          onChange={handleMaxChange}
          className="absolute w-full h-2 appearance-none bg-transparent pointer-events-auto cursor-pointer z-20"
          style={{
            // Custom thumb appearance
            WebkitAppearance: "none",
            background: "transparent",
          }}
        />
      </div>

      {/* Display values */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Tối thiểu</label>
          <div className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
            {formatCurrency(minVal)}₫
          </div>
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Tối đa</label>
          <div className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
            {formatCurrency(maxVal)}₫
          </div>
        </div>
      </div>

      {/* Predefined ranges */}
      <div className="mt-4">
        <div className="text-xs font-medium text-gray-700 mb-2">
          Phạm vi phổ biến
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onChange([min, 1000000])}
            className="px-3 py-1.5 text-xs border rounded-lg hover:bg-gray-50"
          >
            Dưới 1 triệu
          </button>
          <button
            type="button"
            onClick={() => onChange([1000000, 3000000])}
            className="px-3 py-1.5 text-xs border rounded-lg hover:bg-gray-50"
          >
            1-3 triệu
          </button>
          <button
            type="button"
            onClick={() => onChange([3000000, 5000000])}
            className="px-3 py-1.5 text-xs border rounded-lg hover:bg-gray-50"
          >
            3-5 triệu
          </button>
          <button
            type="button"
            onClick={() => onChange([5000000, max])}
            className="px-3 py-1.5 text-xs border rounded-lg hover:bg-gray-50"
          >
            Trên 5 triệu
          </button>
        </div>
      </div>

      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #fff;
          border: 2px solid #3b82f6;
          cursor: pointer;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-top: -7px;
        }

        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #fff;
          border: 2px solid #3b82f6;
          cursor: pointer;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export default PriceRangeSlider;
