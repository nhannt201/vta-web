import React from 'react';
import { motion } from 'framer-motion';


type DividerType = 'wave' | 'triangle' | 'curve' | 'zigzag' | 'dots';

interface SectionDividerProps {
  topColor: string;
  bottomColor: string;
  type?: DividerType;
  height?: number;
  className?: string;
  reversed?: boolean;
}

const SectionDivider: React.FC<SectionDividerProps> = ({
  topColor,
  bottomColor,
  type = 'wave',
  height = 50,
  className = '',
  reversed = false
}) => {
  // Create path based on divider type
  const getPath = (): string => {
    const width = 1200;
    
    switch (type) {
      case 'wave':
        return `M0,${height} V${height/2} Q${width/4},0 ${width/2},${height/2} T${width},${height/2} V${height} H0 Z`;
      case 'triangle':
        return `M0,${height} L${width/2},0 L${width},${height} Z`;
      case 'curve':
        return `M0,${height} V${height/3} C${width/3},${height/8} ${width*2/3},${height*3/8} ${width},${height/3} V${height} H0 Z`;
      case 'zigzag':
        const points = 12;
        const pointWidth = width / points;
        let path = `M0,${height} `;
        
        for (let i = 0; i < points; i++) {
          const x = i * pointWidth;
          const y = i % 2 === 0 ? height/2 : height/4;
          path += `L${x},${y} `;
        }
        
        path += `L${width},${height/2} V${height} H0 Z`;
        return path;
      case 'dots':
        // For dots, just use a simple separating line
        return `M0,${height/2} H${width}`;
      default:
        return `M0,${height} V0 H${width} V${height} Z`;
    }
  };
  
  return (
    <div className={`relative h-${height} w-full overflow-hidden ${className}`}>
      <div className="absolute inset-0" style={{ backgroundColor: reversed ? bottomColor : topColor }}></div>
      <svg
        className="absolute bottom-0 left-0 right-0 w-full"
        height={height}
        viewBox={`0 0 1200 ${height}`}
        fill="none"
        preserveAspectRatio="none"
        style={{ transform: reversed ? 'rotate(180deg)' : undefined }}
      >
        <motion.path
          d={getPath()}
          fill={reversed ? topColor : bottomColor}
          initial={{ opacity: 0, pathLength: 0 }}
          whileInView={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          viewport={{ once: true }}
        />
        
        {/* Animated floating dots */}
        {type === 'dots' && Array.from({ length: 8 }).map((_, i) => (
          <motion.circle
            key={i}
            r={4}
            cy={height / 2}
            cx={150 * (i + 1)}
            fill={reversed ? topColor : bottomColor}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: [0, 1, 0], y: [-10, 10, -10] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "loop",
              delay: i * 0.2,
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }}
            viewport={{ once: true }}
          />
        ))}
      </svg>
    </div>
  );
};

export default SectionDivider;
