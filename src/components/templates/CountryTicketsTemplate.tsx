import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CountryTicketsContent } from '@/types/content';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import { 
  GlobeAltIcon, 
  TicketIcon, 
  CalendarIcon, 
  CurrencyDollarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ChevronDownIcon,
  DocumentTextIcon,
  UsersIcon,
  MapIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline';

interface CountryTicketsTemplateProps {
  content: CountryTicketsContent;
}

const CountryTicketsTemplate: React.FC<CountryTicketsTemplateProps> = ({ content }) => {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(content.ticketOptions[0]?.id || null);
  const [activeTab, setActiveTab] = useState<'overview' | 'tickets' | 'itinerary' | 'faq'>('overview');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleFaq = (index: number) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  // Format price function
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: currency === 'VND' ? 'VND' : 'USD',
      maximumFractionDigits: 0 
    }).format(price);
  };

  return (
    <div className="bg-gray-50">
      {/* Hero section */}
      <div className="relative h-[500px]">
        <Image 
          src={content.heroImage} 
          alt={content.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 flex flex-col justify-end">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center mb-4">
              <GlobeAltIcon className="h-6 w-6 text-blue-400 mr-2" />
              <span className="text-white/90 text-lg font-medium">{content.continent}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{content.title}</h1>
            <p className="text-white/90 text-lg md:text-xl max-w-3xl">{content.description.split('\n')[0]}</p>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="sticky top-0 bg-white shadow-md z-10">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto space-x-1 md:space-x-4 py-2">
            <button 
              className={`px-4 py-2 whitespace-nowrap font-medium rounded-lg transition-colors ${
                activeTab === 'overview' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('overview')}
            >
              Tổng quan
            </button>
            <button 
              className={`px-4 py-2 whitespace-nowrap font-medium rounded-lg transition-colors ${
                activeTab === 'tickets' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('tickets')}
            >
              Vé máy bay
            </button>
            <button 
              className={`px-4 py-2 whitespace-nowrap font-medium rounded-lg transition-colors ${
                activeTab === 'itinerary' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('itinerary')}
            >
              Lịch trình
            </button>
            <button 
              className={`px-4 py-2 whitespace-nowrap font-medium rounded-lg transition-colors ${
                activeTab === 'faq' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('faq')}
            >
              FAQ
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Description section */}
            <section className="bg-white p-6 rounded-xl shadow-sm">
              <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
                Giới thiệu về {content.country}
              </Title>
              <Paragraph className="text-gray-700 whitespace-pre-line mb-6">
                {content.description}
              </Paragraph>

              {/* Video section */}
              {content.videoUrl && (
                <div className="mt-8">
                  <Subtitle className="text-xl font-semibold mb-4 text-gray-800">
                    Video giới thiệu
                  </Subtitle>
                  <div className="relative rounded-lg overflow-hidden aspect-video">
                    <video 
                      ref={videoRef}
                      className="w-full h-full object-cover" 
                      controls
                      poster={content.heroImage}
                    >
                      <source src={content.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              )}
            </section>

            {/* Highlights section */}
            <section className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-6">
                <CheckCircleIcon className="h-6 w-6 text-green-500 mr-2" />
                <Title variant="h2" className="text-2xl font-bold text-gray-800">
                  Điểm nổi bật
                </Title>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.highlightFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{feature}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Gallery section */}
            <section className="bg-white p-6 rounded-xl shadow-sm">
              <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
                Hình ảnh về {content.country}
              </Title>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {content.gallery.map((image, index) => (
                  <div key={index} className="relative h-60 rounded-lg overflow-hidden">
                    <Image 
                      src={image} 
                      alt={`${content.country} - Hình ${index + 1}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Travel info section */}
            <section className="bg-white p-6 rounded-xl shadow-sm">
              <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
                Thông tin du lịch
              </Title>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <DocumentTextIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="font-semibold text-gray-800">Yêu cầu Visa</h3>
                  </div>
                  <p className="text-gray-700">{content.visaRequirements}</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <CalendarIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="font-semibold text-gray-800">Thời điểm tốt nhất để đi</h3>
                  </div>
                  <p className="text-gray-700">{content.bestTimeToVisit}</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <CurrencyDollarIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="font-semibold text-gray-800">Tiền tệ</h3>
                  </div>
                  <p className="text-gray-700">{content.currencyInfo}</p>
                </div>
              </div>
            </section>

            {/* Related destinations */}
            {content.relatedDestinations.length > 0 && (
              <section className="bg-white p-6 rounded-xl shadow-sm">
                <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
                  Điểm đến tương tự
                </Title>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {content.relatedDestinations.map((destination, index) => (
                    <Link 
                      key={index} 
                      href={`/${destination.slug.join('/')}`}
                      className="group block relative h-48 rounded-lg overflow-hidden"
                    >
                      <Image 
                        src={destination.image} 
                        alt={destination.country}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                        <h3 className="text-white font-bold text-xl">{destination.country}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Tickets Tab */}
        {activeTab === 'tickets' && (
          <div className="space-y-8">
            <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
              Các lựa chọn vé máy bay đi {content.country}
            </Title>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {content.ticketOptions.map((option) => {
                const isSelected = selectedTicket === option.id;
                return (
                  <div 
                    key={option.id}
                    className={`border-2 rounded-xl overflow-hidden transition-all duration-300 ${
                      isSelected ? 'border-blue-600 shadow-lg' : 'border-gray-200 shadow-sm'
                    }`}
                  >
                    <div className={`p-4 ${isSelected ? 'bg-blue-50' : 'bg-white'}`}>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{option.title}</h3>
                      <p className="text-gray-600 mb-3">{option.description}</p>
                      <div className="flex items-center mb-4">
                        <PaperAirplaneIcon className="h-5 w-5 text-blue-600 mr-2 rotate-45" />
                        <span className="text-gray-700">{option.duration}</span>
                      </div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-500">Giá từ</span>
                        <span className="text-2xl font-bold text-blue-700">
                          {formatPrice(option.price, option.currency)}
                        </span>
                      </div>
                      <button
                        className={`w-full py-2 px-4 rounded-lg transition-colors font-medium ${
                          isSelected 
                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        }`}
                        onClick={() => setSelectedTicket(option.id)}
                      >
                        {isSelected ? 'Đã chọn' : 'Chọn gói này'}
                      </button>
                    </div>
                    
                    <div className="bg-gray-50 p-4 border-t border-gray-200">
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-800 mb-2 flex items-center">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                          Dịch vụ bao gồm
                        </h4>
                        <ul className="space-y-1 pl-7">
                          {option.includedServices.map((service, index) => (
                            <li key={index} className="text-gray-600 text-sm list-disc">
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {option.excludedServices.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2 flex items-center">
                            <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
                            Không bao gồm
                          </h4>
                          <ul className="space-y-1 pl-7">
                            {option.excludedServices.map((service, index) => (
                              <li key={index} className="text-gray-600 text-sm list-disc">
                                {service}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    
                    <div className="bg-gray-100 p-3 border-t border-gray-200 text-center">
                      <p className="text-sm text-gray-600">
                        Còn <span className="font-bold text-blue-700">{option.availableSeats}</span> chỗ trống
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm mt-8">
              <div className="flex items-center mb-4">
                <UsersIcon className="h-6 w-6 text-blue-600 mr-2" />
                <h3 className="text-lg font-bold text-gray-800">Đặt vé nhóm</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Đi theo nhóm với nhiều người? Hãy liên hệ với chúng tôi để nhận báo giá đặc biệt cho đoàn từ 10 người trở lên.
              </p>
              <Link 
                href="/contact"
                className="inline-block bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Liên hệ ngay
              </Link>
            </div>
          </div>
        )}

        {/* Itinerary Tab */}
        {activeTab === 'itinerary' && (
          <div className="space-y-8">
            <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
              Lịch trình tham khảo
            </Title>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              {content.itinerary.map((day, index) => (
                <div key={index} className="mb-8 last:mb-0">
                  <div className="flex">
                    <div className="relative flex flex-col items-center mr-4">
                      <div className="bg-blue-600 rounded-full h-10 w-10 flex items-center justify-center text-white font-bold">
                        {day.day}
                      </div>
                      {index < content.itinerary.length - 1 && (
                        <div className="h-full w-px bg-blue-300 absolute top-10"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{day.title}</h3>
                      <p className="text-gray-700 mb-4">{day.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-800 mb-2 flex items-center">
                          <MapIcon className="h-5 w-5 text-blue-600 mr-2" />
                          Hoạt động
                        </h4>
                        <ul className="space-y-1 pl-7">
                          {day.activities.map((activity, idx) => (
                            <li key={idx} className="text-gray-600 list-disc">
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {day.meals && (
                        <div className="mb-4">
                          <h4 className="font-medium text-gray-800 mb-2">Bữa ăn:</h4>
                          <p className="text-gray-600">{day.meals.join(', ')}</p>
                        </div>
                      )}
                      
                      {day.accommodation && (
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2">Lưu trú:</h4>
                          <p className="text-gray-600">{day.accommodation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
              <p className="text-blue-800 text-center">
                <span className="font-bold">Lưu ý:</span> Lịch trình trên chỉ mang tính chất tham khảo. Lịch trình cụ thể sẽ phụ thuộc vào loại vé và thời gian bạn chọn.
              </p>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="space-y-8">
            <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800">
              Câu hỏi thường gặp về du lịch {content.country}
            </Title>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="space-y-4">
                {content.faqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300"
                  >
                    <button
                      className="w-full flex justify-between items-center p-4 text-left bg-white hover:bg-gray-50 transition-colors"
                      onClick={() => toggleFaq(index)}
                    >
                      <h3 className="font-medium text-gray-800">{faq.question}</h3>
                      <ChevronDownIcon 
                        className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${
                          openFaqIndex === index ? 'transform rotate-180' : ''
                        }`} 
                      />
                    </button>
                    
                    <div 
                      className={`overflow-hidden transition-all duration-300 ${
                        openFaqIndex === index ? 'max-h-96' : 'max-h-0'
                      }`}
                    >
                      <div className="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 whitespace-pre-line">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <p className="text-gray-700 mb-4">
                Bạn có câu hỏi khác? Đừng ngần ngại liên hệ với đội ngũ tư vấn viên của chúng tôi.
              </p>
              <Link 
                href="/contact"
                className="inline-block bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Liên hệ ngay
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CountryTicketsTemplate;
