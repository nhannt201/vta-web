import React from 'react';
import Image from 'next/image';
import { DestinationContent } from '@/types/content';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import { MapPinIcon, CurrencyDollarIcon, ClockIcon, StarIcon } from '@heroicons/react/24/outline';

interface DestinationTemplateProps {
  content: DestinationContent;
}

const DestinationTemplate: React.FC<DestinationTemplateProps> = ({ content }) => {
  const { currency, startingFrom } = content.pricing;
  const formattedPrice = new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: currency === 'VND' ? 'VND' : 'USD',
    maximumFractionDigits: 0 
  }).format(startingFrom);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Title variant="h1" className="text-3xl md:text-4xl font-bold mb-4">
          {content.title}
        </Title>
        <div className="flex items-center mb-4">
          <MapPinIcon className="h-5 w-5 text-blue-600 mr-1" />
          <span className="text-gray-600">{content.region ? `${content.region}, ` : ''}{content.country}</span>
          
          <div className="ml-4 flex items-center">
            <StarIcon className="h-5 w-5 text-yellow-500 mr-1" />
            <span className="font-medium">{content.rating.toFixed(1)}</span>
          </div>
        </div>
        <Paragraph className="text-gray-700 text-lg">
          {content.description}
        </Paragraph>
      </div>

      {/* Main image */}
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden mb-8">
        <Image 
          src={content.image} 
          alt={content.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="mb-8">
        <Subtitle className="text-blue-600 mb-4 text-xl">Điểm nổi bật</Subtitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {content.highlights.map((highlight, index) => (
            <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <span className="text-blue-600 font-semibold">{index + 1}</span>
              </div>
              <p className="text-gray-700">{highlight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="mb-8 bg-blue-50 p-6 rounded-xl">
        <div className="flex items-center mb-4">
          <CurrencyDollarIcon className="h-6 w-6 text-blue-600 mr-2" />
          <Subtitle className="text-blue-800 text-xl">Giá từ</Subtitle>
        </div>
        <p className="text-3xl font-bold text-blue-600 mb-2">{formattedPrice}</p>
        <p className="text-gray-600">Giá có thể thay đổi tùy thuộc vào thời điểm và loại hình du lịch</p>
      </div>

      {/* Travel Period */}
      {content.travelPeriod && (
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <ClockIcon className="h-6 w-6 text-blue-600 mr-2" />
            <Subtitle className="text-blue-800 text-xl">Thời điểm lý tưởng</Subtitle>
          </div>
          <p className="text-gray-700 mb-4">
            <span className="font-medium">Thời điểm tốt nhất để đi:</span> {content.travelPeriod.bestTimeToVisit}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.travelPeriod.seasons.map((season, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-lg mb-2">{season.name} ({season.months})</h4>
                <p className="text-gray-600">{season.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gallery */}
      <div className="mb-8">
        <Subtitle className="text-blue-600 mb-4 text-xl">Hình ảnh</Subtitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {content.gallery.map((image, index) => (
            <div key={index} className="relative h-60 rounded-lg overflow-hidden">
              <Image 
                src={image} 
                alt={`${content.title} - Hình ${index + 1}`}
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Activities */}
      <div className="mb-8">
        <Subtitle className="text-blue-600 mb-4 text-xl">Hoạt động</Subtitle>
        <div className="flex flex-wrap gap-2">
          {content.activities.map((activity, index) => (
            <span 
              key={index} 
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
            >
              {activity}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DestinationTemplate;
