import React, { useState, useEffect, useRef, useCallback } from 'react';
import debounce from 'lodash/debounce';

interface PriceRangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  step?: number;
  className?: string;
  debounceDelay?: number;
  visualStep?: number;
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
  step = 100000,
  className = '',
  debounceDelay = 150,
  visualStep = 10000,
}) => {
  // Use refs for values that affect rendering but shouldn't trigger re-renders during drag
  const minValueRef = useRef<number>(value[0]);
  const maxValueRef = useRef<number>(value[1]);

  // State used only for final updates and initial render
  const [localValue, setLocalValue] = useState<[number, number]>(value);
  const [dragging, setDragging] = useState<'min' | 'max' | null>(null);

  // DOM refs
  const trackRef = useRef<HTMLDivElement>(null);
  const minThumbRef = useRef<HTMLDivElement>(null);
  const maxThumbRef = useRef<HTMLDivElement>(null);
  const minPositionRef = useRef<number>(0);
  const maxPositionRef = useRef<number>(100);

  const requestRef = useRef<number | undefined>(undefined);

  // Create a debounced version of onChange that only fires when dragging stops
  const debouncedOnChange = useRef(
    debounce((newValue: [number, number]) => {
      onChange(newValue);
    }, debounceDelay),
  ).current;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      debouncedOnChange.cancel();
      if (requestRef.current !== undefined) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [debouncedOnChange]);

  // Function to update DOM directly for smooth animations
  const renderFrame = useCallback(() => {
    if (!minThumbRef.current || !maxThumbRef.current) return;

    // Apply positions directly to DOM for smoother animation
    const minLeft = `${minPositionRef.current}%`;
    const maxLeft = `${maxPositionRef.current}%`;
    const rangeWidth = `${maxPositionRef.current - minPositionRef.current}%`;

    // Update thumbs directly via style properties
    minThumbRef.current.style.left = minLeft;
    maxThumbRef.current.style.left = maxLeft;

    // Update track fill directly
    const trackFill = trackRef.current?.children[0] as HTMLElement;
    if (trackFill) {
      trackFill.style.left = minLeft;
      trackFill.style.width = rangeWidth;
    }
  }, []);

  // Convert value to percent position
  const valueToPercent = useCallback(
    (val: number): number => {
      return Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    },
    [min, max],
  );

  // Convert percent position to value
  const percentToValue = useCallback(
    (percent: number): number => {
      const rawValue = min + ((max - min) * percent) / 100;
      return Math.round(rawValue / visualStep) * visualStep;
    },
    [min, max, visualStep],
  );

  // Update position refs based on current values
  const updatePositionsFromValues = useCallback(() => {
    minPositionRef.current = valueToPercent(minValueRef.current);
    maxPositionRef.current = valueToPercent(maxValueRef.current);
    renderFrame();
  }, [valueToPercent, renderFrame]);

  // Sync with external value changes
  useEffect(() => {
    minValueRef.current = value[0];
    maxValueRef.current = value[1];
    setLocalValue(value);
    updatePositionsFromValues();
  }, [value, updatePositionsFromValues]);

  // Start dragging a thumb
  const startDrag = (type: 'min' | 'max') => () => {
    // Don't call preventDefault in the initial handler, as it might be a passive event
    // Only set the dragging state
    setDragging(type);
  };

  // Handle drag movement with direct DOM updates for smoothness
  const handleDrag = useCallback(
    (clientX: number) => {
      if (!dragging || !trackRef.current) return;

      const rect = trackRef.current.getBoundingClientRect();
      const trackWidth = rect.width;
      const offsetX = clientX - rect.left;

      // Calculate percentage
      const percentage = Math.max(
        0,
        Math.min(100, (offsetX / trackWidth) * 100),
      );
      const newValue = percentToValue(percentage);

      // Update the appropriate value ref based on dragging thumb
      if (dragging === 'min') {
        if (newValue < maxValueRef.current) {
          minValueRef.current = newValue;
          minPositionRef.current = percentage;
        }
      } else {
        if (newValue > minValueRef.current) {
          maxValueRef.current = newValue;
          maxPositionRef.current = percentage;
        }
      }

      // Direct DOM update without React re-rendering
      if (requestRef.current === undefined) {
        requestRef.current = requestAnimationFrame(() => {
          renderFrame();
          // Fixed: Properly set undefined for the ref
          requestRef.current = undefined;
        });
      }
    },
    [dragging, percentToValue, renderFrame],
  );

  // Handle mouse/touch events with optimized rendering
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (dragging) {
        e.preventDefault();
        handleDrag(e.clientX);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (dragging && e.touches.length) {
        // Don't call preventDefault here as the listener is passive
        handleDrag(e.touches[0].clientX);
      }
    };

    const endDrag = () => {
      if (dragging) {
        // Apply the final step when drag ends
        const finalMin = Math.round(minValueRef.current / step) * step;
        const finalMax = Math.round(maxValueRef.current / step) * step;

        // Update refs with the stepped values
        minValueRef.current = finalMin;
        maxValueRef.current = finalMax;

        // Update state for React
        setLocalValue([finalMin, finalMax]);

        // Fire onChange with the final values
        onChange([finalMin, finalMax]);

        // Reset dragging state
        setDragging(null);
      }
    };

    if (dragging) {
      // Add non-passive mouse events
      document.addEventListener('mousemove', handleMouseMove);

      // For touch events, explicitly set passive to false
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
  }, [dragging, handleDrag, onChange, step]);

  // Track click handler
  const handleTrackClick = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    e.preventDefault();

    const rect = trackRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    const clickValue = Math.round(percentToValue(percentage) / step) * step;

    // Determine which thumb to move based on proximity
    const distToMin = Math.abs(clickValue - minValueRef.current);
    const distToMax = Math.abs(clickValue - maxValueRef.current);

    let newValues: [number, number];

    if (distToMin < distToMax) {
      newValues = [clickValue, maxValueRef.current];
    } else {
      newValues = [minValueRef.current, clickValue];
    }

    // Update refs and state
    minValueRef.current = newValues[0];
    maxValueRef.current = newValues[1];
    setLocalValue(newValues);
    updatePositionsFromValues();

    // Notify parent component
    onChange(newValues);
  };

  return (
    <div className={`relative h-8 my-4 ${className}`}>
      {/* Track background */}
      <div
        ref={trackRef}
        className="absolute h-2 bg-gray-200 rounded-full top-1/2 transform -translate-y-1/2 w-full cursor-pointer"
        onClick={handleTrackClick}
      >
        {/* Active track segment - we'll update this directly in the DOM */}
        <div
          className="absolute h-2 bg-blue-500 rounded-full top-0"
          style={{
            left: `${valueToPercent(localValue[0])}%`,
            width: `${valueToPercent(localValue[1]) - valueToPercent(localValue[0])}%`,
          }}
        />
      </div>

      {/* Minimum thumb */}
      <div
        ref={minThumbRef}
        className={`absolute w-6 h-6 bg-white border-2 border-blue-500 rounded-full top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer 
        ${dragging === 'min' ? 'z-20 ring-2 ring-blue-300' : 'z-0'} touch-none`}
        style={{ left: `${valueToPercent(localValue[0])}%` }}
        onMouseDown={startDrag('min')}
        onTouchStart={startDrag('min')}
      />

      {/* Maximum thumb */}
      <div
        ref={maxThumbRef}
        className={`absolute w-6 h-6 bg-white border-2 border-blue-500 rounded-full top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer 
        ${dragging === 'max' ? 'z-20 ring-2 ring-blue-300' : 'z-0'} touch-none`}
        style={{ left: `${valueToPercent(localValue[1])}%` }}
        onMouseDown={startDrag('max')}
        onTouchStart={startDrag('max')}
      />
    </div>
  );
};

export default PriceRangeSlider;
