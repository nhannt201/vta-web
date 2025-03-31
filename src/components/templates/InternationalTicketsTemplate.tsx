import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { InternationalTicketsContent } from '@/types/content';
import { Title, Subtitle } from '@/components/atoms/Typography';
import { GlobeAltIcon, TicketIcon, FireIcon, NewspaperIcon } from '@heroicons/react/24/outline';

interface InternationalTicketsTemplateProps {
  content: InternationalTicketsContent;
}

const InternationalTicketsTemplate: React.FC<InternationalTicketsTemplateProps> = ({ content }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="relative h-[400px] rounded-xl overflow-hidden mb-12">
        <Image 
          src={content.bannerImage} 
          alt={content.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent flex items-center">
          <div className="ml-8 md:ml-16 max-w-xl text-white">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{content.title}</h1>
            <p className="text-lg md:text-xl">{content.description}</p>
          </div>
        </div>
      </div>

      {/* Continents Section */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <GlobeAltIcon className="h-8 w-8 text-blue-600 mr-3" />
          <Title variant="h2" className="text-3xl font-bold text-gray-800">
            Khám phá theo châu lục
          </Title>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.continents.map((continent, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48">
                <Image 
                  src={continent.image} 
                  alt={continent.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-blue-700">{continent.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{continent.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Quốc gia nổi bật:</p>
                  <div className="flex flex-wrap gap-1">
                    {continent.featuredCountries.map((country, idx) => (
                      <span 
                        key={idx} 
                        className="inline-block px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs"
                      >
                        {country}
                      </span>
                    ))}
                  </div>
                </div>
                <Link 
                  href={`/international-tickets/${continent.name.toLowerCase().replace(' ', '-')}`}
                  className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Xem chi tiết
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <TicketIcon className="h-8 w-8 text-blue-600 mr-3" />
          <Title variant="h2" className="text-3xl font-bold text-gray-800">
            Điểm đến nổi bật
          </Title>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.featuredDestinations.map((destination, index) => {
            const formattedPrice = new Intl.NumberFormat('vi-VN', { 
              style: 'currency', 
              currency: destination.currency === 'VND' ? 'VND' : 'USD',
              maximumFractionDigits: 0 
            }).format(destination.price);
            
            return (
              <Link 
                key={index} 
                href={`/${destination.slug.join('/')}`}
                className="group block bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={destination.image} 
                    alt={`${destination.city}, ${destination.country}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-white font-bold text-lg">{destination.city}</p>
                    <p className="text-white/90 text-sm">{destination.country}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <p className="text-gray-500 text-sm">Giá từ</p>
                    <p className="text-blue-600 font-bold">{formattedPrice}</p>
                  </div>
                  <p className="text-gray-700 mt-2 text-sm">Chọn xem chi tiết &rarr;</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Special Offers */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <FireIcon className="h-8 w-8 text-blue-600 mr-3" />
          <Title variant="h2" className="text-3xl font-bold text-gray-800">
            Ưu đãi đặc biệt
          </Title>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.specialOffers.map((offer, index) => (
            <div 
              key={index} 
              className="relative h-64 rounded-xl overflow-hidden shadow-md group"
            >
              <Image 
                src={offer.image} 
                alt={offer.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold mb-2 w-fit">
                  {offer.discount} OFF
                </div>
                <h3 className="text-white font-bold text-xl mb-1">{offer.title}</h3>
                <p className="text-white/90 text-sm mb-3">{offer.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-white/80 text-xs">
                    Hiệu lực đến: {new Date(offer.validUntil).toLocaleDateString('vi-VN')}
                  </p>
                  {offer.code && (
                    <span className="bg-white/20 px-2 py-1 rounded text-white text-xs backdrop-blur-sm">
                      Mã: <span className="font-bold">{offer.code}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Articles */}
      <section className="mb-8">
        <div className="flex items-center mb-8">
          <NewspaperIcon className="h-8 w-8 text-blue-600 mr-3" />
          <Title variant="h2" className="text-3xl font-bold text-gray-800">
            Bài viết liên quan
          </Title>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.relatedArticles.map((article, index) => (
            <Link
              key={index}
              href={`/${article.slug.join('/')}`}
              className="group block bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-40 overflow-hidden">
                <Image 
                  src={article.image} 
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">{article.description}</p>
                <p className="text-blue-600 text-sm mt-3 group-hover:underline">Đọc thêm &rarr;</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default InternationalTicketsTemplate;
