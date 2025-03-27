import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { airlines } from '@/config/site';

// New payment partners data
const paymentPartners = [
  {
    id: 'visa',
    name: 'Visa',
    logo: '/images/payments/visa.svg',
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    logo: '/images/payments/mastercard.svg',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    logo: '/images/payments/paypal.svg',
  },
  {
    id: 'momo',
    name: 'MoMo',
    logo: '/images/payments/momo.webp',
  },
  {
    id: 'vnpay',
    name: 'VNPay',
    logo: '/images/payments/vnpay.jpg',
  },
];

// Autoscrolling partners row with infinite loop effect
const AutoScrollingPartners = ({ partners, direction = 'left', speed = 30 }: { 
  partners: Array<{id: string, name: string, logo: string}>, 
  direction?: 'left' | 'right',
  speed?: number
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [duplicatedPartners, setDuplicatedPartners] = React.useState(partners);
  
  // Duplicate partners to create seamless loop
  useEffect(() => {
    setDuplicatedPartners([...partners, ...partners]);
  }, [partners]);
  
  // Create animated style based on scroll width
  const createAnimationStyle = () => {
    // Get container width if available
    if (scrollRef.current) {
      const contentWidth = scrollRef.current.scrollWidth / 2;
      const animationTransform = direction === 'left' 
        ? `translateX(-${contentWidth}px)` 
        : `translateX(${contentWidth}px)`;
        
      return { 
        transform: animationTransform,
        transition: `transform ${contentWidth / speed}s linear infinite`,
      };
    }
    return {};
  };
  
  return (
    <div className="overflow-hidden">
      <div ref={scrollRef} className="inline-flex whitespace-nowrap">
        <div 
          className="flex items-center whitespace-nowrap"
          style={createAnimationStyle()}
        >
          {duplicatedPartners.map((partner, index) => (
            <div 
              key={`${partner.id}-${index}`}
              className="min-w-fit mx-6 h-10 sm:h-12 flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity"
            >
              <div className="relative h-full aspect-[3/2]">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain filter grayscale hover:grayscale-0 transition-all"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PartnersSections: React.FC = () => {
  return (
    <section className="py-4 bg-gray-50 border-t border-gray-100">
      <div className="max-w-screen-2xl mx-auto overflow-hidden">
        {/* Airlines partners - auto scrolling */}
        <div className="py-2">
          <AutoScrollingPartners partners={airlines} direction="left" speed={25} />
        </div>
        
        {/* Payment partners - auto scrolling opposite direction */}
        <div className="py-2">
          <AutoScrollingPartners partners={paymentPartners} direction="right" speed={30} />
        </div>
      </div>
    </section>
  );
};

export default PartnersSections;
