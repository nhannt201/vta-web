'use client';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface FlyingMaskProps {
  imagePath: string;
  width: number;
  height: number;
  direction?: 'left' | 'right';
  customAnimation?: {
    x?: (number | string)[];
    y?: (number | string)[];
    rotate?: number[];
    scale?: number[];
    opacity?: number[];
    duration?: number;
  };
}

/**
 * FlyingMask component for animated imagery like clouds and planes
 * Can be used across various sections of the site
 */
const FlyingMask: React.FC<FlyingMaskProps> = ({
  imagePath,
  width,
  height,
  direction = 'left',
  customAnimation,
}) => {
  // Default animation based on direction
  const defaultAnimation =
    direction === 'left'
      ? {
        x: [0, '-100%'],
        duration: 30,
      }
      : {
        x: [0, '100%'],
        duration: 30,
      };

  // Animation values (use custom if provided, otherwise default)
  const animationX = customAnimation?.x || defaultAnimation.x;
  const animationY = customAnimation?.y || [0, 0];
  const animationRotate = customAnimation?.rotate || [0, 0];
  const animationScale = customAnimation?.scale || [1, 1];
  const animationOpacity = customAnimation?.opacity || [1, 1];
  const duration = customAnimation?.duration || defaultAnimation.duration;

  return (
    <motion.div
      className="pointer-events-none"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        position: 'relative',
      }}
      animate={{
        x: animationX,
        y: animationY,
        rotate: animationRotate,
        scale: animationScale,
        opacity: animationOpacity,
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'linear',
      }}
    >
      <Image
        src={imagePath}
        alt="Flying element"
        fill
        className="object-contain"
        sizes={`${width}px`}
        priority
      />
    </motion.div>
  );
};

export default FlyingMask;
