import React from 'react';
import { useRouter } from 'next/router';
import { NextPage } from 'next';
import Image from 'next/image';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import Button from '@/components/atoms/Button';
import SearchForm from '@/components/molecules/SearchForm';
import { mainNavItems } from '@/config/site';
import BackToTop from '@/components/atoms/BackToTop';

// Dữ liệu mẫu cho trang vé máy bay
const flightOffers = {
  domestic: [
    {
      id: 1,
      image: 'https://picsum.photos/800/450?random=101',
      title: 'TP.HCM ⟶ Hà Nội',
      price: '1.490.000₫',
      discount: '-15%',
      airline: 'Vietnam Airlines',
      description: 'Thời gian bay: 2h, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=SGN&destination=HAN',
    },
    {
      id: 2,
      image: 'https://picsum.photos/800/450?random=102',
      title: 'Hà Nội ⟶ Đà Nẵng',
      price: '1.290.000₫',
      discount: '-20%',
      airline: 'VietJet Air',
      description: 'Thời gian bay: 1h30m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=HAN&destination=DAD',
    },
    {
      id: 3,
      image: 'https://picsum.photos/800/450?random=103',
      title: 'TP.HCM ⟶ Phú Quốc',
      price: '990.000₫',
      discount: '-25%',
      airline: 'Bamboo Airways',
      description: 'Thời gian bay: 1h10m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=SGN&destination=PQC',
    },
    {
      id: 4,
      image: 'https://picsum.photos/800/450?random=104',
      title: 'Hà Nội ⟶ Nha Trang',
      price: '1.190.000₫',
      discount: '-10%',
      airline: 'Vietnam Airlines',
      description: 'Thời gian bay: 1h45m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=HAN&destination=CXR',
    },
    {
      id: 5,
      image: 'https://picsum.photos/800/450?random=105',
      title: 'TP.HCM ⟶ Đà Lạt',
      price: '750.000₫',
      discount: '-30%',
      airline: 'VietJet Air',
      description: 'Thời gian bay: 50m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=SGN&destination=DLI',
    },
    {
      id: 6,
      image: 'https://picsum.photos/800/450?random=106',
      title: 'Đà Nẵng ⟶ TP.HCM',
      price: '1.190.000₫',
      airline: 'Bamboo Airways',
      description: 'Thời gian bay: 1h30m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=DAD&destination=SGN',
    }
  ],
  international: [
    {
      id: 1,
      image: 'https://picsum.photos/800/450?random=201',
      title: 'TP.HCM ⟶ Singapore',
      price: '2.990.000₫',
      discount: '-20%',
      airline: 'Singapore Airlines',
      description: 'Thời gian bay: 2h, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=SGN&destination=SIN',
    },
    {
      id: 2,
      image: 'https://picsum.photos/800/450?random=202',
      title: 'Hà Nội ⟶ Bangkok',
      price: '2.490.000₫',
      discount: '-15%',
      airline: 'Thai Airways',
      description: 'Thời gian bay: 2h10m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=HAN&destination=BKK',
    },
    {
      id: 3,
      image: 'https://picsum.photos/800/450?random=203',
      title: 'TP.HCM ⟶ Tokyo',
      price: '6.990.000₫',
      discount: '-10%',
      airline: 'Japan Airlines',
      description: 'Thời gian bay: 5h30m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=SGN&destination=TYO',
    },
    {
      id: 4,
      image: 'https://picsum.photos/800/450?random=204',
      title: 'Hà Nội ⟶ Seoul',
      price: '4.990.000₫',
      discount: '-25%',
      airline: 'Korean Air',
      description: 'Thời gian bay: 4h15m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=HAN&destination=ICN',
    },
    {
      id: 5,
      image: 'https://picsum.photos/800/450?random=205',
      title: 'TP.HCM ⟶ Sydney',
      price: '8.990.000₫',
      discount: '-5%',
      airline: 'Vietnam Airlines',
      description: 'Thời gian bay: 8h15m, Bay thẳng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=SGN&destination=SYD',
    },
    {
      id: 6,
      image: 'https://picsum.photos/800/450?random=206',
      title: 'Hà Nội ⟶ Paris',
      price: '15.990.000₫',
      airline: 'Air France',
      description: 'Thời gian bay: 13h30m, 1 điểm dừng, Giá đã bao gồm thuế phí',
      link: '/flights/search-results?origin=HAN&destination=CDG',
    }
  ]
};

const FlightTypePage: NextPage = () => {
  const router = useRouter();
  const { type } = router.query;
  
  // Xác định loại vé (nội địa hoặc quốc tế)
  const isInternational = type === 'international';
  const isDomestic = type === 'domestic';
  
  // Nếu không phải là trang vé nội địa hoặc quốc tế, chuyển hướng về trang chính
  if (!isInternational && !isDomestic && typeof window !== 'undefined') {
    router.push('/');
    return null;
  }

  // Lấy thông tin về submenu từ config
  const getSubmenuInfo = () => {
    const navItem = mainNavItems.find(item => 
      (isInternational && item.title === 'Đặt vé quốc tế') || 
      (isDomestic && item.title === 'Đặt vé nội địa')
    );
    return navItem?.submenu || [];
  };

  const submenuInfo = getSubmenuInfo();
  const offers = isInternational ? flightOffers.international : flightOffers.domestic;
  const title = isInternational ? 'Vé máy bay quốc tế' : 'Vé máy bay nội địa';
  const subtitle = isInternational ? 
    'Khám phá thế giới với các chuyến bay quốc tế' : 
    'Di chuyển thuận tiện trong lãnh thổ Việt Nam';

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative">
          <div className="h-[40vh] relative">
            <Image 
              src={`https://picsum.photos/1920/1080?random=${isInternational ? 1 : 2}`}
              alt={title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 flex items-center">
              <div className="container mx-auto px-4 text-center">
                <Title className="text-white mb-4">{title}</Title>
                <Paragraph className="text-white max-w-2xl mx-auto mb-8">
                  {subtitle}
                </Paragraph>
              </div>
            </div>
          </div>
        </section>

        {/* Search Form */}
        <section className="bg-gray-100 py-8">
          <div className="container mx-auto px-4">
            {/* Show trip type selection on flight type pages */}
            <SearchForm showTripType={true} />
          </div>
        </section>

        {/* Destinations */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Subtitle className="text-blue-600 mb-2">Điểm đến phổ biến</Subtitle>
              <Title variant="h2" className="mb-4">
                {isInternational ? 'Khám phá thế giới' : 'Khám phá Việt Nam'}
              </Title>
              <Paragraph className="max-w-2xl mx-auto text-gray-600">
                {isInternational 
                  ? 'Những điểm đến quốc tế phổ biến nhất với mức giá hấp dẫn. Đặt ngay hôm nay để có chuyến đi tuyệt vời.' 
                  : 'Những điểm đến nội địa được yêu thích nhất với lịch bay đa dạng. Đặt vé ngay để có trải nghiệm tuyệt vời.'}
              </Paragraph>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offers.map((offer) => (
                <div 
                  key={offer.id} 
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48">
                    <Image 
                      src={offer.image}
                      alt={offer.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                    {offer.discount && (
                      <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 m-2 rounded">
                        {offer.discount}
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-1">{offer.title}</h3>
                    <div className="text-sm text-gray-500 mb-3">{offer.airline}</div>
                    <p className="text-gray-600 mb-3 line-clamp-2">{offer.description}</p>
                    
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg text-blue-600">{offer.price}</span>
                      <Button variant="outline" href={offer.link}>
                        Đặt ngay
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular regions */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Subtitle className="text-blue-600 mb-2">Khu vực phổ biến</Subtitle>
              <Title variant="h2" className="mb-4">
                {isInternational ? 'Các châu lục' : 'Các miền'}
              </Title>
              <Paragraph className="max-w-2xl mx-auto text-gray-600">
                Khám phá các chuyến bay đến các khu vực phổ biến nhất
              </Paragraph>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {submenuInfo.map((region, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-40">
                    <Image 
                      src={`https://picsum.photos/800/400?random=${300 + index}`}
                      alt={region.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <h3 className="text-2xl font-bold text-white">{region.title}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <ul className="space-y-2">
                      {region.items.map((item, idx) => (
                        <li key={idx}>
                          <a 
                            href={item.href} 
                            className="text-gray-700 hover:text-blue-600 flex items-center"
                          >
                            <span className="mr-2">•</span>
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Subtitle className="text-blue-600 mb-2">FAQ</Subtitle>
              <Title variant="h2" className="mb-4">Câu hỏi thường gặp</Title>
              <Paragraph className="max-w-2xl mx-auto text-gray-600">
                Giải đáp những thắc mắc phổ biến nhất về việc đặt vé {isInternational ? 'quốc tế' : 'nội địa'}
              </Paragraph>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold mb-3">Làm thế nào để tìm được vé máy bay giá rẻ nhất?</h3>
                  <p className="text-gray-600">
                    Để tìm được vé máy bay giá rẻ, bạn nên đặt vé sớm (khoảng 3-6 tháng trước chuyến đi), linh hoạt về ngày bay, đăng ký nhận thông báo giảm giá, và so sánh giá từ nhiều hãng hàng không khác nhau.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold mb-3">Tôi có cần visa khi đi du lịch nước ngoài không?</h3>
                  <p className="text-gray-600">
                    {isInternational 
                      ? 'Tùy thuộc vào quốc gia bạn đến, yêu cầu về visa sẽ khác nhau. Một số quốc gia miễn visa cho công dân Việt Nam trong thời gian ngắn, trong khi các quốc gia khác yêu cầu phải có visa trước khi nhập cảnh. Bạn nên kiểm tra yêu cầu visa cụ thể cho điểm đến của mình.' 
                      : 'Không, bạn không cần visa khi di chuyển trong lãnh thổ Việt Nam. Bạn chỉ cần mang theo giấy tờ tùy thân (CMND/CCCD) khi đi máy bay nội địa.'}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold mb-3">Có thể thay đổi tên hành khách sau khi đã đặt vé không?</h3>
                  <p className="text-gray-600">
                    Hầu hết các hãng hàng không không cho phép thay đổi tên hành khách sau khi đã đặt vé. Trong trường hợp đó, bạn có thể phải mua vé mới. Một số hãng có thể cho phép sửa lỗi chính tả nhỏ trong tên với một khoản phí. Vui lòng kiểm tra kỹ thông tin hành khách trước khi hoàn tất việc đặt vé.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold mb-3">Làm thế nào để đặt chỗ ngồi trên máy bay?</h3>
                  <p className="text-gray-600">
                    Bạn có thể chọn chỗ ngồi khi đặt vé hoặc trong quá trình check-in online (thường mở trước 24-48 giờ trước giờ khởi hành). Một số hãng bay cung cấp dịch vụ chọn chỗ miễn phí, trong khi các hãng khác có thể tính phí thêm, đặc biệt đối với các vị trí ưu tiên như ghế gần lối đi hoặc có không gian để chân rộng hơn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <BackToTop />
    </div>
  );
};

export default FlightTypePage;
