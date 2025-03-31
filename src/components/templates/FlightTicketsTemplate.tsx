import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GenericContent } from '@/types/content';
import { Title, Subtitle } from '@/components/atoms/Typography';
import { GlobeAltIcon, MapPinIcon, PaperAirplaneIcon, TagIcon, FireIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface FlightTicketsTemplateProps {
  content: GenericContent;
}

const FlightTicketsTemplate: React.FC<FlightTicketsTemplateProps> = ({ content }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with animated elements */}
      <div className="relative overflow-hidden mb-16">
        <div className="h-[500px] relative">
          <Image 
            src="https://picsum.photos/1200/400?random=700" 
            alt="Đặt vé máy bay"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40">
            <div className="container mx-auto px-4 h-full flex items-center">
              <div className="max-w-2xl animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">{content.title}</h1>
                <p className="text-xl md:text-2xl text-white/90 mb-8">{content.description}</p>
                <div className="flex flex-wrap gap-4">
                  <Link 
                    href="/dat-ve-quoc-te"
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl text-lg font-medium"
                  >
                    <GlobeAltIcon className="w-5 h-5 mr-2" />
                    Vé quốc tế
                  </Link>
                  <Link 
                    href="/dat-ve-trong-nuoc"
                    className="inline-flex items-center px-6 py-3 bg-white text-blue-700 rounded-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl text-lg font-medium"
                  >
                    <MapPinIcon className="w-5 h-5 mr-2" />
                    Vé trong nước
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating search box */}
        <div className="container mx-auto px-4 relative -mt-16 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-4xl mx-auto animate-fade-in-up">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Tìm kiếm chuyến bay</h2>
            <div className="flex flex-col md:flex-row gap-6 mb-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Điểm đi</label>
                <select className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Hà Nội (HAN)</option>
                  <option>TP. Hồ Chí Minh (SGN)</option>
                  <option>Đà Nẵng (DAD)</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Điểm đến</label>
                <select className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>TP. Hồ Chí Minh (SGN)</option>
                  <option>Hà Nội (HAN)</option>
                  <option>Tokyo (HND)</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Ngày đi</label>
                <input 
                  type="date" 
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button 
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg font-medium flex items-center"
              >
                <PaperAirplaneIcon className="w-4 h-4 mr-2 rotate-45" />
                Tìm chuyến bay
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Main Content with subtle animation */}
        <div className="bg-white rounded-xl p-8 shadow-md mb-12">
          <div className="prose prose-blue max-w-none mb-8 animate-fade-in" dangerouslySetInnerHTML={{ __html: content.content }} />
        </div>

        {/* Featured Flight Categories */}
        <section className="mb-16">
          <div className="flex items-center mb-8 border-b border-gray-200 pb-4">
            <PaperAirplaneIcon className="h-6 w-6 text-blue-600 mr-3 rotate-45" />
            <Title variant="h2" className="text-2xl md:text-3xl font-bold text-gray-800">
              Khám phá đa dạng chuyến bay
            </Title>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* International Flights - Enhanced card */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 transform hover:-translate-y-1">
              <div className="relative h-56">
                <Image 
                  src="https://picsum.photos/600/400?random=701" 
                  alt="Vé quốc tế"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                  <div className="p-6">
                    <div className="inline-flex items-center px-3 py-1 bg-blue-600/90 backdrop-blur-sm text-white rounded-full mb-3">
                      <GlobeAltIcon className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">Quốc tế</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">Vé quốc tế</h3>
                    <p className="text-white/90 text-sm">
                      Khám phá các điểm đến tuyệt vời trên toàn thế giới
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <TagIcon className="h-4 w-4 text-blue-600 mr-2" />
                    <p className="text-sm font-medium text-gray-700">Điểm đến nổi bật:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Nhật Bản</span>
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Hàn Quốc</span>
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Thái Lan</span>
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Singapore</span>
                  </div>
                </div>
                <div className="space-y-3 mb-4">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">Chuyến bay thẳng từ Việt Nam đi các quốc gia</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">Lựa chọn đa dạng các hãng hàng không quốc tế</p>
                  </div>
                </div>
                <Link 
                  href="/dat-ve-quoc-te"
                  className="inline-block w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
                >
                  Xem vé quốc tế
                </Link>
              </div>
            </div>
            
            {/* Domestic Flights - Enhanced card */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 transform hover:-translate-y-1">
              <div className="relative h-56">
                <Image 
                  src="https://picsum.photos/600/400?random=702" 
                  alt="Vé trong nước"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                  <div className="p-6">
                    <div className="inline-flex items-center px-3 py-1 bg-green-600/90 backdrop-blur-sm text-white rounded-full mb-3">
                      <MapPinIcon className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">Trong nước</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">Vé trong nước</h3>
                    <p className="text-white/90 text-sm">
                      Khám phá vẻ đẹp Việt Nam với các chuyến bay nội địa thuận tiện
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <TagIcon className="h-4 w-4 text-green-600 mr-2" />
                    <p className="text-sm font-medium text-gray-700">Điểm đến nổi bật:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Hà Nội</span>
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">TP.HCM</span>
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Đà Nẵng</span>
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Phú Quốc</span>
                  </div>
                </div>
                <div className="space-y-3 mb-4">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">Nhiều chuyến bay mỗi ngày, linh hoạt thời gian</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">Giá vé cạnh tranh từ các hãng hàng không nội địa</p>
                  </div>
                </div>
                <Link 
                  href="/dat-ve-trong-nuoc"
                  className="inline-block w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
                >
                  Xem vé trong nước
                </Link>
              </div>
            </div>
            
            {/* Special Offers - Enhanced card */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 transform hover:-translate-y-1">
              <div className="relative h-56">
                <Image 
                  src="https://picsum.photos/600/400?random=703" 
                  alt="Ưu đãi đặc biệt"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                  <div className="p-6">
                    <div className="inline-flex items-center px-3 py-1 bg-red-600/90 backdrop-blur-sm text-white rounded-full mb-3">
                      <FireIcon className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">Hot</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">Ưu đãi đặc biệt</h3>
                    <p className="text-white/90 text-sm">
                      Khám phá các chương trình khuyến mãi hấp dẫn, tiết kiệm chi phí
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <TagIcon className="h-4 w-4 text-red-600 mr-2" />
                    <p className="text-sm font-medium text-gray-700">Ưu đãi nổi bật:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium">Flash Sale</span>
                    <span className="inline-block px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium">Vé khứ hồi -30%</span>
                    <span className="inline-block px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium">Combo tiết kiệm</span>
                  </div>
                </div>
                <div className="space-y-3 mb-4">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">Cập nhật ưu đãi mới mỗi tuần từ các hãng bay</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">Tiết kiệm với combo vé máy bay và khách sạn</p>
                  </div>
                </div>
                <Link 
                  href="/khuyen-mai"
                  className="inline-block w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-center font-medium"
                >
                  Xem ưu đãi
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section with improved visualization */}
        <section className="mb-16 bg-gradient-to-r from-blue-600 to-blue-800 p-10 rounded-2xl text-white shadow-xl">
          <Title variant="h2" className="text-2xl md:text-3xl font-bold mb-10 text-center">
            Tại sao hàng triệu khách hàng chọn Vietnam Tickets?
          </Title>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <PaperAirplaneIcon className="h-10 w-10 text-white rotate-45" />
              </div>
              <h3 className="font-bold text-xl mb-3">Nhiều hãng bay</h3>
              <p className="text-white/90">Hơn 25 hãng hàng không trong và ngoài nước, đa dạng lựa chọn cho mọi hành trình</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <TagIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3">Giá cả cạnh tranh</h3>
              <p className="text-white/90">Cam kết giá tốt nhất và minh bạch, không phát sinh chi phí ẩn</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <FireIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3">Ưu đãi hấp dẫn</h3>
              <p className="text-white/90">Khuyến mãi và ưu đãi đặc biệt quanh năm, tiết kiệm cho mọi chuyến đi</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-10 w-10 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl mb-3">Hỗ trợ 24/7</h3>
              <p className="text-white/90">Đội ngũ tư vấn viên chuyên nghiệp sẵn sàng hỗ trợ bạn mọi lúc, mọi nơi</p>
            </div>
          </div>
        </section>
        
        {/* Testimonial Section - New section */}
        <section className="mb-16">
          <div className="flex items-center mb-8 border-b border-gray-200 pb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-600 mr-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
            <Title variant="h2" className="text-2xl md:text-3xl font-bold text-gray-800">
              Khách hàng nói gì về chúng tôi
            </Title>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600 text-sm ml-2">5.0/5.0</span>
              </div>
              <p className="text-gray-700 mb-4 italic">"Tôi đã sử dụng dịch vụ của Vietnam Tickets nhiều lần và luôn hài lòng. Giá cả hợp lý, dịch vụ chuyên nghiệp và nhiều ưu đãi hấp dẫn."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">TH</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Trần Hương</p>
                  <p className="text-gray-500 text-sm">Hà Nội</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600 text-sm ml-2">5.0/5.0</span>
              </div>
              <p className="text-gray-700 mb-4 italic">"Đặt vé đi Nhật qua Vietnam Tickets vừa rồi, được tư vấn rất nhiệt tình. Nhân viên hỗ trợ tôi hoàn tất thủ tục visa và lịch trình cho chuyến đi."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">LM</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Lê Minh</p>
                  <p className="text-gray-500 text-sm">TP.HCM</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600 text-sm ml-2">5.0/5.0</span>
              </div>
              <p className="text-gray-700 mb-4 italic">"Ưu đãi flash sale của Vietnam Tickets thực sự rất tốt. Tôi tiết kiệm được 30% cho chuyến bay đi Đà Nẵng. Quá trình đặt vé dễ dàng và nhanh chóng."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">PT</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Phạm Thảo</p>
                  <p className="text-gray-500 text-sm">Cần Thơ</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Optional Sections from CMS */}
        {content.sections && content.sections.length > 0 && (
          <section className="mb-16">
            {content.sections.map((section, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-md mb-8 last:mb-0">
                <Title variant="h2" className="text-2xl font-bold mb-6 text-gray-800 border-b border-gray-200 pb-3">
                  {section.title}
                </Title>
                <div className="text-gray-700 prose prose-blue max-w-none">
                  {section.content.split('\n').map((paragraph, i) => (
                    <p key={i} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
        
        {/* Newsletter Section */}
        <section className="relative mb-16 overflow-hidden rounded-2xl">
          <div className="absolute inset-0 bg-blue-600 opacity-10 z-0">
            {/* Background pattern */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 800">
              <defs>
                <pattern id="pattern" patternUnits="userSpaceOnUse" width="40" height="40" patternTransform="rotate(45)">
                  <rect x="0" y="0" width="100%" height="100%" fill="none"/>
                  <circle cx="20" cy="20" r="3" fill="currentColor" className="text-blue-500"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#pattern)"/>
            </svg>
          </div>
          
          <div className="relative z-10 p-10">
            <div className="text-center max-w-xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Nhận thông báo ưu đãi đặc biệt</h3>
              <p className="text-gray-600 mb-6">
                Đăng ký nhận thông báo về các chương trình khuyến mãi, ưu đãi đặc biệt và cập nhật mới nhất từ Vietnam Tickets.
              </p>
              <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Nhập địa chỉ email của bạn"
                  className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                >
                  Đăng ký
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
      
      {/* Add custom CSS animations */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FlightTicketsTemplate;
