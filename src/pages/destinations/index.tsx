import React from 'react';
import { NextPage } from 'next';
import Image from 'next/image';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import Button from '@/components/atoms/Button';

// Mock data
const destinations = [
  {
    id: 1,
    image: 'https://picsum.photos/800/600?random=20',
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    description: 'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới, nổi tiếng với hàng nghìn hòn đảo đá vôi và vùng biển xanh trong.',
    rating: 4.8,
  },
  {
    id: 2,
    image: 'https://picsum.photos/800/600?random=21',
    title: 'Hội An',
    location: 'Quảng Nam, Việt Nam',
    description: 'Thành phố cổ Hội An là điểm đến được UNESCO công nhận với kiến trúc độc đáo và không khí yên bình đầy mê hoặc.',
    rating: 4.9,
  },
  {
    id: 3,
    image: 'https://picsum.photos/800/600?random=22',
    title: 'Phú Quốc',
    location: 'Kiên Giang, Việt Nam',
    description: 'Hòn đảo thiên đường với bãi biển cát trắng, nước biển trong xanh và ẩm thực hải sản phong phú.',
    rating: 4.7,
  },
  {
    id: 4,
    image: 'https://picsum.photos/800/600?random=23',
    title: 'Sapa',
    location: 'Lào Cai, Việt Nam',
    description: 'Thị trấn miền núi nổi tiếng với những ruộng bậc thang, bản làng dân tộc thiểu số và những cảnh quan hùng vĩ của dãy Hoàng Liên Sơn.',
    rating: 4.6,
  },
  {
    id: 5,
    image: 'https://picsum.photos/800/600?random=24',
    title: 'Ninh Bình',
    location: 'Ninh Bình, Việt Nam',
    description: 'Được mệnh danh là "Hạ Long trên cạn" với những danh lam thắng cảnh nổi tiếng như Tam Cốc - Bích Động, Tràng An, Hang Múa.',
    rating: 4.7,
  },
  {
    id: 6,
    image: 'https://picsum.photos/800/600?random=25',
    title: 'Đà Lạt',
    location: 'Lâm Đồng, Việt Nam',
    description: 'Thành phố ngàn hoa với khí hậu mát mẻ quanh năm, những đồi thông, hồ nước và kiến trúc Pháp cổ điển.',
    rating: 4.8,
  },
  // Thêm các điểm đến khác ở đây
];

const DestinationsPage: NextPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Subtitle className="text-blue-600 mb-2">Khám phá</Subtitle>
            <Title variant="h1" className="mb-4">Điểm đến du lịch hàng đầu</Title>
            <Paragraph className="max-w-2xl mx-auto text-gray-600">
              Khám phá những điểm đến tuyệt vời nhất tại Việt Nam và quốc tế. Từ biển xanh cát trắng, đến núi non hùng vĩ và những thành phố sôi động.
            </Paragraph>
          </div>
          
          {/* Filters */}
          <div className="bg-white rounded-lg shadow p-4 mb-10 flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">Khu vực</label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option>Tất cả khu vực</option>
                <option>Miền Bắc</option>
                <option>Miền Trung</option>
                <option>Miền Nam</option>
                <option>Quốc tế</option>
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">Loại hình du lịch</label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option>Tất cả loại hình</option>
                <option>Biển</option>
                <option>Núi</option>
                <option>Thành phố</option>
                <option>Di sản</option>
                <option>Tâm linh</option>
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">Sắp xếp theo</label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option>Phổ biến nhất</option>
                <option>Giá thấp đến cao</option>
                <option>Giá cao đến thấp</option>
                <option>Đánh giá cao nhất</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button variant="primary">Lọc kết quả</Button>
            </div>
          </div>
          
          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <div 
                key={destination.id} 
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64">
                  <Image 
                    src={destination.image}
                    alt={destination.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{destination.title}</h3>
                      <p className="text-gray-600">{destination.location}</p>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                      <span className="ml-1 text-gray-700">{destination.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{destination.description}</p>
                  <Button variant="outline" href={`/destinations/${destination.id}`}>
                    Khám phá ngay
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="inline-flex">
              <a href="#" className="px-3 py-2 border border-gray-300 rounded-l-md bg-white text-gray-700 hover:bg-gray-50">
                Trước
              </a>
              <a href="#" className="px-3 py-2 border-t border-b border-gray-300 bg-blue-50 text-blue-600 font-medium">
                1
              </a>
              <a href="#" className="px-3 py-2 border-t border-b border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                2
              </a>
              <a href="#" className="px-3 py-2 border-t border-b border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                3
              </a>
              <a href="#" className="px-3 py-2 border border-gray-300 rounded-r-md bg-white text-gray-700 hover:bg-gray-50">
                Sau
              </a>
            </nav>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default DestinationsPage;
