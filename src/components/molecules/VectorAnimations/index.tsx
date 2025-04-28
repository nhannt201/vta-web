'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import FlyingMask from '../FlyingMask';

export const PlaneAnimation = ({
  size = 'medium',
  position = 'top-right',
  speed = 'normal',
  opacity = 0.6,
}: {
  size?: 'small' | 'medium' | 'large';
  position?: 'top-right' | 'top-left' | 'center';
  speed?: 'slow' | 'normal' | 'fast';
  opacity?: number;
}) => {
  // Determine dimensions based on size
  let width, height;
  switch (size) {
    case 'small':
      width = 60;
      height = 60;
      break;
    case 'large':
      width = 120;
      height = 120;
      break;
    default:
      width = 90;
      height = 90;
  }

  // Determine positions based on position prop
  let positionStyles = {};
  switch (position) {
    case 'top-left':
      positionStyles = { top: '15%', left: '5%' };
      break;
    case 'center':
      positionStyles = { top: '40%', left: '25%' };
      break;
    default:
      positionStyles = { top: '15%', right: '5%' };
  }

  // Determine animation speed
  let duration;
  switch (speed) {
    case 'slow':
      duration = 45;
      break;
    case 'fast':
      duration = 15;
      break;
    default:
      duration = 30;
  }

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ ...positionStyles, opacity }}
    >
      <FlyingMask
        imagePath="/images/herosection/plane.png"
        width={width}
        height={height}
        customAnimation={{
          x: [0, '100vw'],
          y: [0, -20, 0, 20, 0],
          rotate: [0, 5, 0, -5, 0],
          duration,
        }}
      />
    </motion.div>
  );
};

export const CloudAnimation = ({
  cloudType = 'top',
  size = 'medium',
  position = 'top-right',
  speed = 'normal',
  opacity = 0.5,
}: {
  cloudType?: 'top' | 'bottom';
  size?: 'small' | 'medium' | 'large';
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  speed?: 'slow' | 'normal' | 'fast';
  opacity?: number;
}) => {
  // Determine dimensions based on size
  let width, height;
  switch (size) {
    case 'small':
      width = 70;
      height = 50;
      break;
    case 'large':
      width = 150;
      height = 90;
      break;
    default:
      width = 100;
      height = 70;
  }

  // Determine positions based on position prop
  let positionStyles = {};
  switch (position) {
    case 'top-left':
      positionStyles = { top: '10%', left: '5%' };
      break;
    case 'bottom-right':
      positionStyles = { bottom: '10%', right: '5%' };
      break;
    case 'bottom-left':
      positionStyles = { bottom: '10%', left: '5%' };
      break;
    default:
      positionStyles = { top: '10%', right: '5%' };
  }

  // Determine animation speed
  let duration;
  switch (speed) {
    case 'slow':
      duration = 80;
      break;
    case 'fast':
      duration = 20;
      break;
    default:
      duration = 40;
  }

  const imagePath =
    cloudType === 'top'
      ? '/images/herosection/top-cloud.png'
      : '/images/herosection/bottom-cloud.png';

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ ...positionStyles, opacity }}
    >
      <FlyingMask
        imagePath={imagePath}
        width={width}
        height={height}
        customAnimation={{
          x: [0, 50, 0, -50, 0],
          y: [0, 20, 0, -20, 0],
          duration,
        }}
      />
    </motion.div>
  );
};

export const VectorMapAnimation = ({
  position = 'center',
  opacity = 0.05,
  animate = true,
}: {
  position?: 'center' | 'top' | 'bottom';
  opacity?: number;
  animate?: boolean;
}) => {
  let positionStyles = {};
  switch (position) {
    case 'top':
      positionStyles = { top: 0, left: 0, right: 0, height: '70%' };
      break;
    case 'bottom':
      positionStyles = { bottom: 0, left: 0, right: 0, height: '70%' };
      break;
    default:
      positionStyles = { top: '15%', left: 0, right: 0, height: '70%' };
  }

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ ...positionStyles, opacity }}
      animate={
        animate
          ? {
              scale: [1, 1.02, 1],
              opacity: [opacity, opacity * 1.5, opacity],
            }
          : {}
      }
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative w-full h-full">
        <Image
          src="/images/world-map-dots.png"
          fill
          className="object-contain"
          alt="World Map Background"
        />
      </div>
    </motion.div>
  );
};
