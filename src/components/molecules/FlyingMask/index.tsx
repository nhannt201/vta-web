import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// Define a more specific type for animation values
type AnimationValue = string | number | Array<string | number>;

interface FlyingMaskProps {
  direction?: 'left' | 'right';
  position?: 'left' | 'right' | 'center';
  width?: number;
  height?: number;
  imagePath: string;
  alt?: string;
  customAnimation?: {
    x?: AnimationValue;
    y?: AnimationValue;
    rotate?: AnimationValue;
    duration?: number;
  };
}

const FlyingMask: React.FC<FlyingMaskProps> = ({
  direction = 'right',
  position = 'center',
  width = 166,
  height = 463,
  imagePath,
  alt = 'Flying Mask',
  customAnimation,
}) => {
  // Use custom animation if provided, otherwise use defaults
  const animation = customAnimation || {
    x: direction === 'right' ? ['45%', '55%', '45%', '55%', '45%'] : ['55%', '45%', '55%', '45%', '55%'],
    y: ['15%', '18%', '20%', '18%', '15%'],
    rotate: direction === 'right' ? [-5, 5, -5, 5, -5] : [5, -5, 5, -5, 5],
    duration: 20
  };

  // Default initial position
  const initialX = position === 'left' ? '15%' : position === 'right' ? '85%' : '50%';
  const initialY = position === 'right' ? '22%' : '15%';

  return (
    <motion.div
      className="absolute z-[5] pointer-events-none"
      initial={{ 
        x: initialX, 
        y: initialY, 
        rotate: direction === 'right' ? -5 : 5
      }}
      animate={{
        x: animation.x,
        y: animation.y,
        rotate: animation.rotate,
      }}
      transition={{
        duration: animation.duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      style={{
        width,
        height
      }}
    >
      <Image 
        src={imagePath}
        alt={alt}
        width={width}
        height={height}
        className={`w-full h-full object-contain ${direction === 'left' ? 'scale-x-[-1]' : ''}`}
      />
    </motion.div>
  );
};

export default FlyingMask;
