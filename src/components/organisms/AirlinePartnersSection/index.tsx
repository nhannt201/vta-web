import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { airlines } from '@/config/site';
import SectionDivider from '@/components/atoms/SectionDivider';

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
    
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);
  
  // Duplicate airlines array to create continuous scrolling effect
  const extendedAirlines = [...airlines, ...airlines];
  
  return (
    <div className="relative bg-white">
      <section className="py-8">
        <div className="container mx-auto px-4">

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
      
      {/* Fixed position divider at the bottom of the section */}
      <SectionDivider 
        topColor="white" 
        bottomColor="rgba(255, 243, 230, 0.85)" 
        type="clouds" 
        height={70}
      />
    </div>
  );
};

export default AirlinePartnersSection;
