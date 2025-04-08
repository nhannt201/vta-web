import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Title, Paragraph } from "../../atoms/Typography";

interface CardProps {
  image: string;
  title: string;
  description: string;
  link?: string;
  price?: string;
  discount?: string;
  className?: string;
}

const Card = ({
  image,
  title,
  description,
  link,
  price,
  discount,
  className = "",
}: CardProps) => {
  return (
    <motion.div
      className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow ${className}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative h-48 sm:h-64">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        {discount && (
          <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 m-2 rounded">
            {discount}
          </div>
        )}
      </div>
      <div className="p-4">
        <Title variant="h4" className="mb-2 line-clamp-1">
          {title}
        </Title>
        <Paragraph className="text-gray-600 mb-3 line-clamp-2">
          {description}
        </Paragraph>

        <div className="flex justify-between items-center">
          {price && (
            <span className="font-bold text-lg text-blue-600">{price}</span>
          )}

          {link && (
            <a
              href={link}
              className="text-blue-500 hover:text-blue-700 font-medium flex items-center"
            >
              Xem chi tiết
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Card;
