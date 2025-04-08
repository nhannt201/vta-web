import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { airlines } from "@/config/site";

// New payment partners data - exported for Footer use only
export const paymentPartners = [
  {
    id: "visa",
    name: "Visa",
    logo: "/images/payments/visa.svg",
  },
  {
    id: "mastercard",
    name: "Mastercard",
    logo: "/images/payments/mastercard.svg",
  },
  {
    id: "paypal",
    name: "PayPal",
    logo: "/images/payments/paypal.svg",
  },
  {
    id: "momo",
    name: "MoMo",
    logo: "/images/payments/momo.webp",
  },
  {
    id: "vnpay",
    name: "VNPay",
    logo: "/images/payments/vnpay.jpg",
  },
];

// Autoscrolling partners row with infinite loop effect
const AutoScrollingPartners = ({
  partners,
  direction = "left",
  speed = 30,
}: {
  partners: Array<{ id: string; name: string; logo: string }>;
  direction?: "left" | "right";
  speed?: number;
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [duplicatedPartners, setDuplicatedPartners] = useState<
    Array<{ id: string; name: string; logo: string }>
  >([]);
  const [containerWidth, setContainerWidth] = useState(0);

  // Calculate how many times to duplicate the partners to ensure continuous scrolling
  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const containerWidth = container.clientWidth;
      setContainerWidth(containerWidth);

      // Safer approach to calculate width without DOM manipulation
      let estimatedItemWidth = 150; // Approximate width of each partner logo + margins

      if (partners.length > 0) {
        // Use a more reliable method to estimate the row width
        estimatedItemWidth = Math.max(200, containerWidth / 4); // Assume at least 4 items per row
      }

      const singleRowWidth = estimatedItemWidth * partners.length;

      // Calculate number of copies needed (at least 4 to ensure smooth looping)
      const copiesNeeded = Math.max(
        4,
        Math.ceil((containerWidth * 2) / singleRowWidth),
      );

      // Create duplicated array with enough copies
      let duplicated: Array<{ id: string; name: string; logo: string }> = [];
      for (let i = 0; i < copiesNeeded; i++) {
        duplicated = [
          ...duplicated,
          ...partners.map((partner) => ({
            ...partner,
            key: `${partner.id}-${i}`,
          })),
        ];
      }

      setDuplicatedPartners(duplicated);
    }
  }, [partners]);

  // Animation keyframes for infinite scrolling
  // Slow down animation by increasing the duration (multiplied by 2.5 for slower speed)
  const animationDuration = `${Math.max(30, 250 / speed)}s`;
  const animationName = direction === "left" ? "scrollLeft" : "scrollRight";

  return (
    <div className="overflow-hidden w-full" ref={scrollRef}>
      <div
        className="inline-flex"
        style={{
          animation: `${animationName} ${animationDuration} linear infinite`,
        }}
      >
        {duplicatedPartners.map((partner, index) => (
          <div
            key={`${partner.id}-${index}`}
            className="min-w-fit mx-4 h-14 sm:h-16 md:h-20 flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity"
          >
            <div className="relative h-full aspect-[3/2]">
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                className="object-contain filter grayscale hover:grayscale-0 transition-all"
                sizes="(max-width: 640px) 100px, (max-width: 768px) 150px, 200px"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-${containerWidth}px);
          }
        }

        @keyframes scrollRight {
          0% {
            transform: translateX(-${containerWidth}px);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

const PartnersSections: React.FC = () => {
  return (
    <section className="py-4 bg-gray-50 border-t border-gray-100 w-full">
      {/* Section separator */}
      <div className="w-full max-w-screen-2xl mx-auto px-4 mb-4">
        <div className="flex items-center">
          <div className="flex-grow h-px bg-gray-200"></div>
          <h3 className="mx-4 text-base font-medium text-gray-500">
            Đối tác hàng không
          </h3>
          <div className="flex-grow h-px bg-gray-200"></div>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        {/* Airlines partners - auto scrolling left - slower speed */}
        <div className="py-2">
          <AutoScrollingPartners
            partners={airlines}
            direction="left"
            speed={15}
          />
        </div>
      </div>
    </section>
  );
};

export default PartnersSections;
