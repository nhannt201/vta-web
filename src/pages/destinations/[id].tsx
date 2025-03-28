import React from 'react';
import { useRouter } from 'next/router';
import { NextPage } from 'next';
import Image from 'next/image';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import Button from '@/components/atoms/Button';

// Define the destination interface
interface Destination {
  id: number;
  title: string;
  location: string;
  mainImage: string;
  gallery: string[];
  description: string;
  longDescription: string;
  rating: number;
  priceRange: string;
  activities: string[];
  bestTimeToVisit: string;
  howToGetThere: string;
  nearbyAttractions: string[];
}

// Define destinations data type with numeric indices
interface DestinationsData {
  [key: number]: Destination;
}

// Mock data
const destinationsData: DestinationsData = {
  1: {
    id: 1,
    title: 'Hạ Long Bay',
    location: 'Quảng Ninh, Việt Nam',
    mainImage: 'https://picsum.photos/1200/600?random=20',
    gallery: [
      'https://picsum.photos/800/600?random=201',
      'https://picsum.photos/800/600?random=202',
      'https://picsum.photos/800/600?random=203',
      'https://picsum.photos/800/600?random=204',
    ],
    description: 'Vịnh Hạ Long là một trong những kỳ quan thiên nhiên của thế giới, nổi tiếng với hàng nghìn hòn đảo đá vôi và vùng biển xanh trong. Vịnh Hạ Long được UNESCO công nhận là Di sản Thiên nhiên Thế giới và là điểm đến hàng đầu khi du lịch miền Bắc Việt Nam.',
    longDescription: `
      <p>Vịnh Hạ Long, một trong bảy kỳ quan thiên nhiên mới của thế giới, nằm tại tỉnh Quảng Ninh, cách Hà Nội khoảng 170km. Với diện tích rộng lớn, vịnh Hạ Long có hơn 1.600 hòn đảo đá vôi lớn nhỏ, tạo nên một quần thể cảnh quan thiên nhiên tuyệt đẹp.</p>
      
      <p>Tên gọi "Hạ Long" có nghĩa là "rồng đáp xuống", gắn liền với truyền thuyết về một con rồng đã xuống biển và tạo nên vịnh này. Đến với Hạ Long, du khách sẽ được chiêm ngưỡng những hòn đảo với những hình thù kỳ thú, hang động tuyệt đẹp như hang Sửng Sốt, hang Đầu Gỗ, và các làng chài nổi truyền thống.</p>
      
      <p>Hoạt động phổ biến nhất khi đến Hạ Long là tham gia tour thuyền để khám phá vịnh. Có nhiều loại tour từ vài giờ đến vài ngày, cho phép du khách ngắm bình minh trên vịnh, tham gia các hoạt động như chèo thuyền kayak, lặn biển, hay thư giãn trên boong tàu.</p>
    `,
    rating: 4.8,
    priceRange: 'VND 2,000,000 - 5,000,000',
    activities: ['Tham quan hang động', 'Chèo thuyền kayak', 'Tắm biển', 'Câu mực đêm', 'Ngắm bình minh/hoàng hôn'],
    bestTimeToVisit: 'Tháng 10 đến tháng 4 (mùa khô)',
    howToGetThere: 'Từ Hà Nội, bạn có thể đi xe khách (4-5 giờ) hoặc tàu cao tốc (1.5 giờ) đến Hạ Long. Các công ty du lịch cũng cung cấp dịch vụ đưa đón.',
    nearbyAttractions: ['Vịnh Lan Hạ', 'Đảo Cát Bà', 'Bãi Cháy', 'Thành phố Hạ Long'],
  },
  // Thêm dữ liệu cho các điểm đến khác tại đây
};

const DestinationDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  
  // Xử lý loading state
  if (!id) {
    return <div className="min-h-screen pt-24 flex items-center justify-center">Đang tải...</div>;
  }
  
  // Lấy dữ liệu dựa trên id (fix typing)
  const numericId = Number(id);
  const destination = destinationsData[numericId];
  
  // Xử lý khi không tìm thấy dữ liệu
  if (!destination) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-24 pb-16 container mx-auto px-4 text-center">
          <Title className="mb-4">Không tìm thấy điểm đến</Title>
          <Paragraph className="mb-8">Rất tiếc, chúng tôi không thể tìm thấy thông tin về điểm đến này.</Paragraph>
          <Button variant="primary" href="/destinations">Quay lại trang điểm đến</Button>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero banner */}
        <div className="relative h-[50vh] mb-8">
          <Image 
            src={destination.mainImage}
            alt={destination.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <div className="container mx-auto px-4 pb-8">
              <Subtitle className="text-white mb-2">{destination.location}</Subtitle>
              <Title className="text-white mb-4">{destination.title}</Title>
              <div className="flex items-center">
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <span className="ml-1 text-white">{destination.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              <section className="bg-white rounded-xl shadow-md p-6 mb-8">
                <Subtitle className="text-blue-600 mb-4">Tổng quan</Subtitle>
                <Paragraph className="mb-6">{destination.description}</Paragraph>
                <div dangerouslySetInnerHTML={{ __html: destination.longDescription }} className="prose max-w-none" />
              </section>
              
              <section className="bg-white rounded-xl shadow-md p-6 mb-8">
                <Subtitle className="text-blue-600 mb-4">Hoạt động nổi bật</Subtitle>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {destination.activities.map((activity, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {activity}
                    </li>
                  ))}
                </ul>
              </section>
              
              <section className="bg-white rounded-xl shadow-md p-6 mb-8">
                <Subtitle className="text-blue-600 mb-4">Hình ảnh</Subtitle>
                <div className="grid grid-cols-2 gap-4">
                  {destination.gallery.map((img, index) => (
                    <div key={index} className="relative h-48 rounded-lg overflow-hidden">
                      <Image 
                        src={img}
                        alt={`${destination.title} - Hình ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
            
            {/* Sidebar */}
            <div>
              <div className="bg-white rounded-xl shadow-md p-6 mb-8 sticky top-24">
                <Subtitle className="text-blue-600 mb-4">Thông tin hữu ích</Subtitle>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-1">Giá tham khảo</h4>
                  <p>{destination.priceRange}</p>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-1">Thời điểm lý tưởng</h4>
                  <p>{destination.bestTimeToVisit}</p>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-1">Cách di chuyển</h4>
                  <p>{destination.howToGetThere}</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-1">Địa điểm lân cận</h4>
                  <ul className="list-disc pl-5">
                    {destination.nearbyAttractions.map((attraction, index) => (
                      <li key={index}>{attraction}</li>
                    ))}
                  </ul>
                </div>
                
                <Button variant="primary" size="lg" className="w-full mb-2">
                  Đặt tour ngay
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  Tìm khách sạn gần đây
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default DestinationDetailPage;
