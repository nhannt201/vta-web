import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Subtitle, Title } from '../../atoms/Typography';
import { airlines } from '@/config/site';

const AirlinePartnersSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Automatic scrolling effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    
    let animationId: number;
    let scrollPosition = 0;
    const totalWidth = scrollContainer.scrollWidth;
    const containerWidth = scrollContainer.clientWidth;
    
    const scroll = () => {
      if (!scrollContainer) return;
      
      scrollPosition += 0.5;
      if (scrollPosition >= totalWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(scroll);
    };
    
    // Only start auto-scroll if content is wider than container
    if (totalWidth > containerWidth) {
      animationId = requestAnimationFrame(scroll);
    }
    
    // Pause animation on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(scroll);
    };
    
    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      cancelAnimationFrame(animationId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);
  
  // Duplicate airlines array to create continuous scrolling effect
  const extendedAirlines = [...airlines, ...airlines];
  
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <Subtitle className="text-blue-600 mb-2 text-center">Đối tác hàng không</Subtitle>
        <Title variant="h3" className="mb-6 text-center">Bay cùng những hãng hàng không tốt nhất</Title>
        
        <div 
          ref={scrollRef}
          className="overflow-x-auto hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex items-center space-x-12 py-6 min-w-max">
            {extendedAirlines.map((airline, index) => (
              <motion.div
                key={`${airline.id}-${index}`}
                className="flex items-center justify-center bg-white p-4 rounded-lg shadow-sm h-20 min-w-36"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative h-12 w-32">
                  <Image
                    src={airline.logo}
                    alt={airline.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <style jsx>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </section>
  );
};

export default AirlinePartnersSection;
