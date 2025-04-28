import React from 'react';
import { motion } from 'framer-motion';

// Define safe positions for decorative elements
const safePositions = {
  topLeft: { x: '5%', y: '10%' },
  topRight: { x: '90%', y: '15%' },
  centerLeft: { x: '8%', y: '50%' },
  centerRight: { x: '92%', y: '60%' },
  bottomLeft: { x: '7%', y: '85%' },
  bottomRight: { x: '85%', y: '90%' },
};

interface NewsBackgroundProps {
  activeColor?: string; // Add prop for active category color
}

export const NewsBackground: React.FC<NewsBackgroundProps> = ({ activeColor = '#2563eb' }) => {
  // Create dynamic color classes based on the active color
  const colorLight = `${activeColor}10`; // 10% opacity
  const colorMedium = `${activeColor}20`; // 20% opacity

  // Modified circles with dynamic colors
  const circleElements = [
    {
      id: 1,
      size: 60,
      ...safePositions.topLeft,
      delay: 0.2,
      color: colorLight,
    },
    {
      id: 2,
      size: 80,
      ...safePositions.topRight,
      delay: 0.5,
      color: colorMedium,
    },
    {
      id: 3,
      size: 50,
      ...safePositions.centerLeft,
      delay: 0.3,
      color: colorLight,
    },
    {
      id: 4,
      size: 70,
      ...safePositions.centerRight,
      delay: 0.7,
      color: colorMedium,
    },
    {
      id: 5,
      size: 90,
      ...safePositions.bottomLeft,
      delay: 0.4,
      color: colorLight,
    },
    {
      id: 6,
      size: 65,
      ...safePositions.bottomRight,
      delay: 0.6,
      color: colorMedium,
    },
  ];

  const floatingBlurs = [
    { id: 1, x: '15%', y: '20%', size: 180, delay: 0.5, color: colorLight },
    { id: 2, x: '80%', y: '70%', size: 200, delay: 1.2, color: colorMedium },
    { id: 3, x: '60%', y: '25%', size: 160, delay: 0.8, color: colorLight },
  ];

  const patternElements = [
    {
      id: 1,
      element: (
        <motion.div
          className="absolute w-40 h-40 border-2 border-dashed border-blue-300 rounded-full opacity-10"
          style={{ top: '18%', right: '10%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        />
      ),
    },
    {
      id: 2,
      element: (
        <motion.div
          className="absolute w-24 h-24 border border-indigo-200 rounded-full opacity-20"
          style={{ bottom: '15%', left: '12%' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ),
    },
    {
      id: 3,
      element: (
        <motion.div
          className="absolute w-32 h-32 border-2 border-blue-100 rounded-full opacity-15"
          style={{ top: '60%', right: '15%' }}
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: {
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            },
            scale: {
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        />
      ),
    },
  ];

  // Circle element component
  const CircleElement = ({
    size,
    x,
    y,
    delay,
    color,
  }: {
    size: number;
    x: string;
    y: string;
    delay: number;
    color: string;
  }) => (
    <motion.div
      className={`absolute rounded-full ${color} blur-xl`}
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        zIndex: 0,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.05, 0.08, 0.05],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    />
  );

  // Floating blur effect
  const FloatingBlur = ({
    size,
    x,
    y,
    delay,
    color,
  }: {
    size: number;
    x: string;
    y: string;
    delay: number;
    color: string;
  }) => (
    <motion.div
      className={`absolute rounded-full ${color} blur-3xl`}
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        zIndex: 0,
      }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.03, 0.07, 0.03],
        y: [0, -20, 0],
        x: [0, 10, 0],
      }}
      transition={{
        opacity: {
          duration: 8,
          delay,
          repeat: Infinity,
          repeatType: 'reverse',
        },
        y: {
          duration: 12,
          delay: delay + 1,
          repeat: Infinity,
          repeatType: 'reverse',
        },
        x: {
          duration: 10,
          delay: delay + 2,
          repeat: Infinity,
          repeatType: 'reverse',
        },
      }}
    />
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Large floating blur elements */}
      {floatingBlurs.map(blur => (
        <FloatingBlur
          key={blur.id}
          size={blur.size}
          x={blur.x}
          y={blur.y}
          delay={blur.delay}
          color={blur.color}
        />
      ))}

      {/* Decorative circles with animation */}
      {circleElements.map(circle => (
        <CircleElement
          key={circle.id}
          size={circle.size}
          x={circle.x}
          y={circle.y}
          delay={circle.delay}
          color={circle.color}
        />
      ))}

      {/* Pattern elements */}
      {patternElements.map(pattern => pattern.element)}

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10 opacity-30 z-0"
        style={{
          backgroundSize: '30px 30px',
          backgroundImage:
            `linear-gradient(to right, ${colorLight} 1px, transparent 1px), linear-gradient(to bottom, ${colorLight} 1px, transparent 1px)`,
        }}
      />
    </div>
  );
};
