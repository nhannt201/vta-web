import React from 'react';
import { motion } from 'framer-motion';

type DividerType = 'wave' | 'triangle' | 'curve' | 'zigzag' | 'dots' | 'bubbles' | 'mountains' | 'clouds' | 'arches';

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
        return `M0,${height} V${height/2} Q${width/6},0 ${width/3},${height/2} T${width*2/3},${height/2} T${width},${height/2} V${height} H0 Z`;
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
      case 'bubbles':
        // No need for a path as we'll use individual circles
        return '';
      case 'mountains':
        const peaks = 5;
        const peakWidth = width / peaks;
        let mountainPath = `M0,${height} `;
        
        for (let i = 0; i <= peaks; i++) {
          const x = i * peakWidth;
          // Add some randomness to peak heights
          const peakHeight = i % 2 === 0 ? height/4 : height/3;
          
          if (i === 0) {
            mountainPath += `L${x},${height} `;
          } else {
            // Create a mountain peak with 3 points (up and down)
            const prevX = (i-1) * peakWidth;
            const midX = prevX + (peakWidth/2);
            mountainPath += `L${midX},${peakHeight} L${x},${height} `;
          }
        }
        
        mountainPath += `V${height} H0 Z`;
        return mountainPath;
      case 'clouds':
        let cloudPath = `M0,${height} `;
        const cloudSegments = 6;
        const cloudWidth = width / cloudSegments;
        
        for (let i = 0; i < cloudSegments; i++) {
          const startX = i * cloudWidth;
          const midX = startX + cloudWidth/2;
          const endX = startX + cloudWidth;
          const cloudHeight = height/2;
          
          cloudPath += `Q${startX + cloudWidth/4},${cloudHeight*0.7} ${midX},${cloudHeight} Q${midX + cloudWidth/4},${cloudHeight*1.3} ${endX},${cloudHeight} `;
        }
        
        cloudPath += `V${height} H0 Z`;
        return cloudPath;
      case 'arches':
        let archPath = `M0,${height} `;
        const archCount = 8;
        const archWidth = width / archCount;
        
        for (let i = 0; i < archCount; i++) {
          const startX = i * archWidth;
          const endX = startX + archWidth;
          archPath += `Q${startX + (archWidth/2)},${height/4} ${endX},${height} `;
        }
        
        return archPath;
      default:
        return `M0,${height} V0 H${width} V${height} Z`;
    }
  };
  
  const renderBubbles = () => {
    // Create randomized bubbles
    return Array.from({ length: 12 }).map((_, i) => {
      const bubbleSize = Math.random() * 10 + 5;
      const xPosition = (i * 100) + (Math.random() * 50);
      const yOffset = Math.random() * height * 0.7;
      
      return (
        <motion.circle
          key={i}
          r={bubbleSize}
          cx={xPosition}
          cy={height - yOffset}
          fill={reversed ? topColor : bottomColor}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: [0, 0.7, 0],
            y: [0, -30, -60]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            repeatType: "loop",
            delay: i * 0.3,
            ease: "easeInOut",
          }}
          viewport={{ once: true }}
        />
      );
    });
  };
  
  return (
    <div className={`relative h-${height} w-full overflow-hidden ${className}`} style={{ height: height }}>
      <div className="absolute inset-0" style={{ backgroundColor: reversed ? bottomColor : topColor }}></div>
      <svg
        className="absolute bottom-0 left-0 right-0 w-full"
        height={height}
        viewBox={`0 0 1200 ${height}`}
        fill="none"
        preserveAspectRatio="none"
        style={{ transform: reversed ? 'rotate(180deg)' : undefined }}
      >
        {type !== 'bubbles' && (
          <motion.path
            d={getPath()}
            fill={reversed ? topColor : bottomColor}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
        
        {/* Animated floating dots */}
        {type === 'dots' && Array.from({ length: 8 }).map((_, i) => (
          <motion.circle
            key={i}
            r={4}
            cy={height / 2}
            cx={150 * (i + 1)}
            fill={reversed ? topColor : bottomColor}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: [0.7, 1, 0.7], y: [-5, 5, -5] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "loop",
              delay: i * 0.2,
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }}
          />
        ))}
        
        {/* Render bubbles */}
        {type === 'bubbles' && renderBubbles()}
      </svg>
    </div>
  );
};

export default SectionDivider;
