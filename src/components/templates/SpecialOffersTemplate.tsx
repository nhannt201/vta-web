import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SpecialOffersContent } from '@/types/content';
import { Title, Subtitle } from '@/components/atoms/Typography';
import { FireIcon, TagIcon, GiftIcon, CalendarIcon } from '@heroicons/react/24/outline';

interface SpecialOffersTemplateProps {
  content: SpecialOffersContent;
}

const SpecialOffersTemplate: React.FC<SpecialOffersTemplateProps> = ({ content }) => {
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

      {/* Current Offers */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <FireIcon className="h-8 w-8 text-red-600 mr-3" />
          <Title variant="h2" className="text-3xl font-bold text-gray-800">
            Ưu đãi hiện tại
          </Title>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {content.offers.map((offer, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
              <div className="relative h-56">
                <Image 
                  src={offer.image} 
                  alt={offer.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 600px"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {offer.discount} OFF
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{offer.title}</h3>
                <p className="text-gray-600 mb-4">{offer.description}</p>
                
                <div className="flex items-center mb-4">
                  <CalendarIcon className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-sm text-gray-700">
                    Hiệu lực đến: {new Date(offer.validUntil).toLocaleDateString('vi-VN')}
                  </span>
                </div>
                
                {offer.code && (
                  <div className="flex items-center mb-4">
                    <TagIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <div className="px-3 py-1 bg-blue-50 text-blue-800 rounded-md font-mono">
                      {offer.code}
                    </div>
                  </div>
                )}
                
                {offer.destinations && offer.destinations.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Áp dụng cho:</p>
                    <div className="flex flex-wrap gap-1">
                      {offer.destinations.map((destination, idx) => (
                        <span 
                          key={idx} 
                          className="inline-block px-2 py-1 bg-gray-100 text-gray-800 rounded-md text-xs"
                        >
                          {destination}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {offer.terms && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500">{offer.terms}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Destinations with Discounts */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <GiftIcon className="h-8 w-8 text-green-600 mr-3" />
          <Title variant="h2" className="text-3xl font-bold text-gray-800">
            Điểm đến giảm giá hấp dẫn
          </Title>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.featuredDestinations.map((destination, index) => {
            const originalPrice = new Intl.NumberFormat('vi-VN', { 
              style: 'currency', 
              currency: destination.currency === 'VND' ? 'VND' : 'USD',
              maximumFractionDigits: 0 
            }).format(destination.price);
            
            const discountedPrice = new Intl.NumberFormat('vi-VN', { 
              style: 'currency', 
              currency: destination.currency === 'VND' ? 'VND' : 'USD',
              maximumFractionDigits: 0 
            }).format(destination.price * (1 - destination.discount/100));
            
            return (
              <Link 
                key={index} 
                href={`/${destination.slug.join('/')}`}
                className="group block bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={destination.image} 
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 300px"
                  />
                  <div className="absolute top-0 right-0 bg-red-600 text-white px-2 py-1 text-sm font-bold">
                    -{destination.discount}%
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {destination.name}
                  </h3>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-gray-400 text-xs line-through">{originalPrice}</p>
                      <p className="text-red-600 font-bold text-lg">{discountedPrice}</p>
                    </div>
                    <span className="text-blue-600 text-sm group-hover:underline">Đặt ngay</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="mb-16 bg-blue-50 rounded-xl p-8">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Nhận thông báo ưu đãi mới nhất</h3>
          <p className="text-gray-600 mb-6">
            Đăng ký nhận thông báo để không bỏ lỡ các chương trình khuyến mãi và ưu đãi đặc biệt từ Vietnam Tickets.
          </p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Nhập địa chỉ email của bạn"
              className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Đăng ký ngay
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2">
            Chúng tôi sẽ không bao giờ chia sẻ email của bạn với bất kỳ ai khác.
          </p>
        </div>
      </section>
    </div>
  );
};

export default SpecialOffersTemplate;
