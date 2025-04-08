import React, { useState, useEffect, useRef, useCallback } from 'react';

interface PriceRangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  step?: number;
  className?: string;
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
  step = 100000,
  className = '',
}) => {
  const [localValue, setLocalValue] = useState<[number, number]>(value);
  const [dragging, setDragging] = useState<'min' | 'max' | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const minThumbRef = useRef<HTMLDivElement>(null);
  const maxThumbRef = useRef<HTMLDivElement>(null);

  // Sync local state with props
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Convert price value to percentage for positioning
  const valueToPercent = useCallback(
    (val: number): number => {
      return ((val - min) / (max - min)) * 100;
    },
    [min, max],
  );

  // Convert percentage to price value
  const percentToValue = useCallback(
    (percent: number): number => {
      // Get raw value
      const rawValue = min + ((max - min) * percent) / 100;
      // Round to nearest step
      return Math.round(rawValue / step) * step;
    },
    [min, max, step],
  );

  // Calculate positions for rendering
  const minThumbPosition = valueToPercent(localValue[0]);
  const maxThumbPosition = valueToPercent(localValue[1]);

  // Start dragging a thumb
  const startDrag = (type: 'min' | 'max') => () => {
    setDragging(type);
  };

  // Handle mouse move during drag
  const handleDrag = useCallback(
    (clientX: number) => {
      if (!dragging || !trackRef.current) return;

      const rect = trackRef.current.getBoundingClientRect();
      const trackWidth = rect.width;
      const offsetX = clientX - rect.left;

      // Calculate percentage and keep it within 0-100
      const percentage = Math.max(
        0,
        Math.min(100, (offsetX / trackWidth) * 100),
      );

      // Get new value based on percentage
      const newValue = percentToValue(percentage);

      // Update the appropriate thumb while maintaining min/max order
      if (dragging === 'min') {
        if (newValue < localValue[1]) {
          setLocalValue([newValue, localValue[1]]);
        }
      } else {
        if (newValue > localValue[0]) {
          setLocalValue([localValue[0], newValue]);
        }
      }
    },
    [dragging, localValue, percentToValue],
  );

  // Handle mouse/touch events
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      handleDrag(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length) {
        handleDrag(e.touches[0].clientX);
      }
    };

    const endDrag = () => {
      if (dragging) {
        onChange(localValue);
        setDragging(null);
      }
    };

    if (dragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove, {
        passive: true,
      });
      document.addEventListener('mouseup', endDrag);
      document.addEventListener('touchend', endDrag);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseup', endDrag);
      document.removeEventListener('touchend', endDrag);
    };
  }, [dragging, handleDrag, localValue, onChange]);

  // Track click handler
  const handleTrackClick = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    e.preventDefault(); // This is fine for mouse events

    // Determine if click is closer to min or max thumb
    const rect = trackRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    const clickValue = percentToValue(percentage);

    const distToMin = Math.abs(clickValue - localValue[0]);
    const distToMax = Math.abs(clickValue - localValue[1]);

    // Move the closest thumb to click position
    if (distToMin < distToMax) {
      onChange([clickValue, localValue[1]]);
    } else {
      onChange([localValue[0], clickValue]);
    }
  };

  return (
    <div className={`relative h-8 my-4 ${className}`}>
      {/* Track background */}
      <div
        ref={trackRef}
        className="absolute h-2 bg-gray-200 rounded-full top-1/2 transform -translate-y-1/2 w-full cursor-pointer"
        onClick={handleTrackClick}
      />

      {/* Active track segment */}
      <div
        className="absolute h-2 bg-blue-500 rounded-full top-1/2 transform -translate-y-1/2"
        style={{
          left: `${minThumbPosition}%`,
          width: `${maxThumbPosition - minThumbPosition}%`,
        }}
      />

      {/* Minimum thumb */}
      <div
        ref={minThumbRef}
        className={`absolute w-6 h-6 bg-white border-2 border-blue-500 rounded-full top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer 
        ${dragging === 'min' ? 'z-20 ring-2 ring-blue-300' : 'z-10'}`}
        style={{ left: `${minThumbPosition}%` }}
        onMouseDown={startDrag('min')}
        onTouchStart={startDrag('min')}
      />

      {/* Maximum thumb */}
      <div
        ref={maxThumbRef}
        className={`absolute w-6 h-6 bg-white border-2 border-blue-500 rounded-full top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer 
        ${dragging === 'max' ? 'z-20 ring-2 ring-blue-300' : 'z-10'}`}
        style={{ left: `${maxThumbPosition}%` }}
        onMouseDown={startDrag('max')}
        onTouchStart={startDrag('max')}
      />
    </div>
  );
};

export default PriceRangeSlider;
