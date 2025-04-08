import React from "react";
import { motion } from "framer-motion";

// Safe positions for decorative elements - away from content
const safePositions = {
  topLeft: { x: "3%", y: "5%" },
  topRight: { x: "92%", y: "12%" },
  bottomLeft: { x: "5%", y: "90%" },
  bottomRight: { x: "90%", y: "92%" },
};

// Element definitions with safe positioning
const circleElements = [
  {
    id: 1,
    size: 60,
    ...safePositions.topLeft,
    delay: 0,
    color: "bg-green-200",
  },
  {
    id: 2,
    size: 80,
    ...safePositions.topRight,
    delay: 0.5,
    color: "bg-blue-200",
  },
  {
    id: 3,
    size: 40,
    ...safePositions.bottomRight,
    delay: 0.3,
    color: "bg-yellow-200",
  },
  {
    id: 4,
    size: 100,
    ...safePositions.bottomLeft,
    delay: 0.7,
    color: "bg-indigo-200",
  },
];

const promoCircleElements = [
  {
    id: 1,
    size: 70,
    ...safePositions.topLeft,
    delay: 0.2,
    color: "bg-red-200",
  },
  {
    id: 2,
    size: 90,
    ...safePositions.topRight,
    delay: 0.6,
    color: "bg-orange-200",
  },
  {
    id: 3,
    size: 50,
    ...safePositions.bottomRight,
    delay: 0.4,
    color: "bg-yellow-200",
  },
  {
    id: 4,
    size: 110,
    ...safePositions.bottomLeft,
    delay: 0.8,
    color: "bg-pink-200",
  },
];

const luxuryCircleElements = [
  {
    id: 1,
    size: 65,
    ...safePositions.topLeft,
    delay: 0.1,
    color: "bg-purple-200",
  },
  {
    id: 2,
    size: 85,
    ...safePositions.topRight,
    delay: 0.4,
    color: "bg-indigo-200",
  },
  {
    id: 3,
    size: 45,
    ...safePositions.bottomRight,
    delay: 0.2,
    color: "bg-violet-200",
  },
  {
    id: 4,
    size: 105,
    ...safePositions.bottomLeft,
    delay: 0.6,
    color: "bg-teal-200",
  },
];

const dotElements = [
  { id: 1, ...safePositions.topLeft, size: 4, delay: 0.2, duration: 3 },
  { id: 2, ...safePositions.topRight, size: 6, delay: 0.7, duration: 4 },
  { id: 3, ...safePositions.bottomRight, size: 5, delay: 0.5, duration: 5 },
  { id: 4, ...safePositions.bottomLeft, size: 3, delay: 1.1, duration: 3.5 },
];

const squareElements = [
  {
    id: 1,
    size: 50,
    ...safePositions.topLeft,
    delay: 0.1,
    color: "bg-blue-200",
    rotation: 15,
  },
  {
    id: 2,
    size: 70,
    ...safePositions.topRight,
    delay: 0.4,
    color: "bg-teal-200",
    rotation: -10,
  },
  {
    id: 3,
    size: 40,
    ...safePositions.bottomRight,
    delay: 0.3,
    color: "bg-green-200",
    rotation: 25,
  },
  {
    id: 4,
    size: 60,
    ...safePositions.bottomLeft,
    delay: 0.5,
    color: "bg-cyan-200",
    rotation: -20,
  },
];

// Add location-specific elements
const locationElements = [
  {
    id: 1,
    size: 55,
    ...safePositions.topLeft,
    delay: 0.1,
    color: "bg-blue-200",
  },
  {
    id: 2,
    size: 75,
    ...safePositions.topRight,
    delay: 0.4,
    color: "bg-sky-200",
  },
  {
    id: 3,
    size: 45,
    ...safePositions.bottomRight,
    delay: 0.2,
    color: "bg-cyan-200",
  },
  {
    id: 4,
    size: 95,
    ...safePositions.bottomLeft,
    delay: 0.6,
    color: "bg-indigo-200",
  },
];

interface CircleElementProps {
  size: number;
  x: string;
  y: string;
  delay: number;
  color: string;
}

interface DotElementProps {
  x: string;
  y: string;
  size: number;
  delay: number;
  duration: number;
}

export const DecorativeCircle = ({
  size,
  x,
  y,
  delay,
  color,
}: CircleElementProps) => (
  <motion.div
    className={`absolute rounded-full ${color} opacity-20`}
    style={{
      width: size,
      height: size,
      left: x,
      top: y,
      zIndex: 0,
    }}
    initial={{ scale: 0, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 0.1 }}
    transition={{
      duration: 1.5,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 2,
    }}
    viewport={{ once: true }}
  />
);

export const FloatingDot = ({
  x,
  y,
  size,
  delay,
  duration,
}: DotElementProps) => (
  <motion.div
    className="absolute rounded-full bg-blue-400"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      opacity: 0.1,
      zIndex: 0,
    }}
    animate={{
      y: ["-15px", "15px", "-15px"],
      opacity: [0.1, 0.2, 0.1],
    }}
    transition={{
      y: {
        repeat: Infinity,
        duration,
        ease: "easeInOut",
        delay,
      },
      opacity: {
        repeat: Infinity,
        duration,
        ease: "easeInOut",
        delay,
      },
    }}
  />
);

export const DecorativeSquare = ({
  size,
  x,
  y,
  delay,
  color,
  rotation,
}: {
  size: number;
  x: string;
  y: string;
  delay: number;
  color: string;
  rotation: number;
}) => (
  <motion.div
    className={`absolute ${color} opacity-20`}
    style={{
      width: size,
      height: size,
      left: x,
      top: y,
      zIndex: 0,
      transform: `rotate(${rotation}deg)`,
    }}
    initial={{ scale: 0, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 0.1 }}
    transition={{
      duration: 1.5,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 2,
    }}
    viewport={{ once: true }}
  />
);

export const DecorativeBackground = ({
  style = "mixed",
}: {
  style?:
    | "dots"
    | "circles"
    | "mixed"
    | "promo"
    | "luxury"
    | "travel"
    | "location";
}) => {
  // Lookup for which elements to render based on style
  const elementsMap = {
    circles: circleElements,
    mixed: circleElements,
    promo: promoCircleElements,
    luxury: luxuryCircleElements,
    travel: squareElements,
    location: locationElements,
  };

  // Pattern elements based on style
  const patterns = {
    mixed: (
      <motion.div
        className="absolute top-[5%] right-[5%] w-40 h-40 border-4 border-dashed border-blue-300 rounded-full opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
    ),
    promo: (
      <motion.div
        className="absolute top-[3%] right-[7%] w-32 h-32 border-4 border-dashed border-purple-300 rounded-full opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
    ),
    luxury: (
      <motion.div
        className="absolute top-[4%] right-[6%] w-40 h-40 border-2 border-indigo-300 rounded-full opacity-20"
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    ),
    travel: (
      <motion.div
        className="absolute top-[3%] right-[6%] w-20 h-20 border-4 border-teal-300 rounded-lg transform rotate-15 opacity-20"
        animate={{ rotate: [15, 30, 15], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    ),
    location: (
      <motion.div
        className="absolute top-[4%] right-[5%] w-36 h-36 border-4 border-blue-300 rounded-full opacity-20"
        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />
    ),
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Render appropriate circles/squares based on style */}
      {["circles", "mixed", "promo", "luxury", "location"].includes(style) &&
        elementsMap[style as keyof typeof elementsMap].map((elem) => (
          <DecorativeCircle
            key={elem.id}
            size={elem.size}
            x={elem.x}
            y={elem.y}
            delay={elem.delay}
            color={elem.color}
          />
        ))}

      {/* Render travel/destinations style squares */}
      {style === "travel" &&
        squareElements.map((elem) => (
          <DecorativeSquare
            key={elem.id}
            size={elem.size}
            x={elem.x}
            y={elem.y}
            delay={elem.delay}
            color={elem.color}
            rotation={elem.rotation}
          />
        ))}

      {/* Render dots if style is dots or mixed */}
      {(style === "dots" || style === "mixed") &&
        dotElements.map((dot) => (
          <FloatingDot
            key={dot.id}
            x={dot.x}
            y={dot.y}
            size={dot.size}
            delay={dot.delay}
            duration={dot.duration}
          />
        ))}

      {/* Add style-specific animated pattern */}
      {patterns[style as keyof typeof patterns]}
    </div>
  );
};
