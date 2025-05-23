'use client';
import React, { useState, useEffect } from 'react';
import { NextPage } from 'next';
import { Title, Paragraph } from '@/components/atoms/Typography';

// Removed Breadcrumb import
import {
  DocumentTextIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ArrowPathIcon,
  UserIcon,
  ShieldCheckIcon,
  ScaleIcon,
  PhoneIcon,
  BookOpenIcon,
  LightBulbIcon,
} from '@heroicons/react/24/outline';

interface ContactConfig {
  branches?: any[];
  faqItems?: any[];
  messengerUrl?: string;
  supportEmail?: string;
  mainPhone?: string;
}

interface TermsTemplateProps {
  contactConfig: ContactConfig;
}

const TermsTemplate: NextPage<TermsTemplateProps> = ({ contactConfig }) => {
  const [activeSection, setActiveSection] = useState('section1');

  // Handle scroll and update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');

      sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < 200) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 100,
        behavior: 'smooth',
      });
    }
  };

  const sections = [
    {
      id: 'section1',
      title: 'Chấp nhận điều khoản',
      icon: <DocumentTextIcon className="w-6 h-6" />,
    },
    {
      id: 'section2',
      title: 'Thay đổi điều khoản',
      icon: <ArrowPathIcon className="w-6 h-6" />,
    },
    {
      id: 'section3',
      title: 'Dịch vụ đặt vé và đặt phòng',
      icon: <BookOpenIcon className="w-6 h-6" />,
    },
    {
      id: 'section4',
      title: 'Giá cả và thanh toán',
      icon: <CurrencyDollarIcon className="w-6 h-6" />,
    },
    {
      id: 'section5',
      title: 'Chính sách hủy và hoàn tiền',
      icon: <ClockIcon className="w-6 h-6" />,
    },
    {
      id: 'section6',
      title: 'Tài khoản người dùng',
      icon: <UserIcon className="w-6 h-6" />,
    },
    {
      id: 'section7',
      title: 'Quyền sở hữu trí tuệ',
      icon: <LightBulbIcon className="w-6 h-6" />,
    },
    {
      id: 'section8',
      title: 'Giới hạn trách nhiệm',
      icon: <ShieldCheckIcon className="w-6 h-6" />,
    },
    {
      id: 'section9',
      title: 'Luật áp dụng và giải quyết tranh chấp',
      icon: <ScaleIcon className="w-6 h-6" />,
    },
    {
      id: 'section10',
      title: 'Liên hệ',
      icon: <PhoneIcon className="w-6 h-6" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow pb-16 bg-gray-50">
        <div className="container relative">
          {/* Table of Contents - Floating on desktop, scrollable on mobile */}
          <div className="lg:sticky lg:top-24 lg:float-left lg:w-64 bg-white rounded-lg shadow-md p-4 mb-6 mr-8 hidden lg:block">
            <h3 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">
              Mục lục
            </h3>
            <ul className="space-y-3">
              {sections.map(section => (
                <li key={section.id}>
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className={`flex items-center w-full text-left p-2 rounded-md transition-colors ${activeSection === section.id
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    <span className="mr-2">{section.icon}</span>
                    <span className="text-sm">{section.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Table of Contents */}
          <div className="lg:hidden mb-8 bg-white rounded-lg shadow-md p-4 overflow-x-auto">
            <div className="flex space-x-4">
              {sections.map(section => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex flex-col items-center justify-center min-w-[100px] p-3 rounded-md transition-colors ${activeSection === section.id
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                    }`}
                >
                  <span className="mb-2">{section.icon}</span>
                  <span className="text-xs text-center">{section.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:ml-80 pt-8">
            <div className="max-w-5xl bg-white p-8 rounded-lg shadow-md mb-6">
              <Title className="text-3xl mb-6 text-gray-800">
                Điều khoản dịch vụ
              </Title>

              <div className="flex items-center mb-8 text-gray-500 border-b pb-4">
                <ClockIcon className="w-5 h-5 mr-2" />
                <span>Cập nhật lần cuối: 01/06/2023</span>
              </div>

              <Paragraph className="mb-8 text-gray-600 leading-relaxed">
                Chào mừng bạn đến với Vietnam Tickets. Vui lòng đọc kỹ các Điều
                khoản dịch vụ này trước khi sử dụng trang web và dịch vụ của
                chúng tôi. Bằng việc truy cập hoặc sử dụng trang web và dịch vụ
                của chúng tôi, bạn đồng ý bị ràng buộc bởi các điều khoản và
                điều kiện này.
              </Paragraph>

              <div className="space-y-12">
                <section
                  id="section1"
                  className="scroll-mt-24 transition-all duration-300"
                >
                  <div className="flex items-center mb-4 text-blue-600">
                    <DocumentTextIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      1. Chấp nhận điều khoản
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Bằng cách truy cập và sử dụng trang web này, bạn xác nhận
                      rằng bạn đã đọc, hiểu và đồng ý tuân theo các Điều khoản
                      dịch vụ này, cũng như Chính sách quyền riêng tư của chúng
                      tôi. Nếu bạn không đồng ý với bất kỳ phần nào của các điều
                      khoản này, vui lòng không sử dụng trang web hoặc dịch vụ
                      của chúng tôi.
                    </Paragraph>
                  </div>
                </section>

                <section id="section2" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <ArrowPathIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      2. Thay đổi điều khoản
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Chúng tôi có quyền sửa đổi, cập nhật hoặc thay đổi các
                      Điều khoản dịch vụ này vào bất kỳ lúc nào. Các thay đổi sẽ
                      có hiệu lực ngay khi được đăng trên trang web. Việc bạn
                      tiếp tục sử dụng trang web sau khi những thay đổi được
                      đăng tải đồng nghĩa với việc bạn chấp nhận và đồng ý với
                      những thay đổi đó.
                    </Paragraph>
                  </div>
                </section>

                <section id="section3" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <BookOpenIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      3. Dịch vụ đặt vé và đặt phòng
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Vietnam Tickets cung cấp dịch vụ trung gian để bạn có thể
                      đặt vé máy bay, phòng khách sạn, tour du lịch và các dịch
                      vụ liên quan. Khi bạn đặt vé hoặc dịch vụ qua trang web
                      của chúng tôi:
                    </Paragraph>
                    <ul className="list-none space-y-3 mb-2">
                      {[
                        'Bạn xác nhận rằng bạn đã đọc và đồng ý với các điều khoản và điều kiện của các nhà cung cấp dịch vụ (hãng hàng không, khách sạn, công ty tour, v.v.).',
                        'Bạn đảm bảo rằng tất cả thông tin cá nhân và thông tin thanh toán bạn cung cấp là chính xác và đầy đủ.',
                        'Bạn chịu trách nhiệm cung cấp thông tin chính xác về hành khách, bao gồm tên đầy đủ như trong giấy tờ tùy thân được sử dụng khi đi du lịch.',
                        'Bạn hiểu rằng một khi đặt chỗ được xác nhận và thanh toán, các quy định về thay đổi và hủy bỏ của nhà cung cấp dịch vụ sẽ được áp dụng.',
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 mr-3">
                            <span className="text-blue-600 font-medium text-sm">
                              {index + 1}
                            </span>
                          </div>
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section id="section4" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <CurrencyDollarIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      4. Giá cả và thanh toán
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Tất cả giá cả hiển thị trên trang web của chúng tôi là
                      bằng Việt Nam Đồng (VNĐ) và có thể thay đổi mà không cần
                      thông báo trước. Chúng tôi nỗ lực cung cấp thông tin giá
                      chính xác, nhưng không chịu trách nhiệm cho bất kỳ sai sót
                      nào. Việc thanh toán phải được thực hiện đầy đủ tại thời
                      điểm đặt chỗ, trừ khi có quy định khác.
                    </Paragraph>
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Chúng tôi chấp nhận nhiều phương thức thanh toán khác
                      nhau, bao gồm thẻ tín dụng/thẻ ghi nợ, chuyển khoản ngân
                      hàng và các phương thức thanh toán điện tử khác. Bạn đồng
                      ý rằng bạn có quyền sử dụng phương thức thanh toán mà bạn
                      cung cấp.
                    </Paragraph>
                  </div>
                </section>

                <section id="section5" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <ClockIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      5. Chính sách hủy và hoàn tiền
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Chính sách hủy và hoàn tiền có thể khác nhau tùy thuộc vào
                      loại dịch vụ và nhà cung cấp. Các điều kiện cụ thể sẽ được
                      hiển thị rõ ràng trong quá trình đặt chỗ và trong xác nhận
                      đặt chỗ của bạn. Nhìn chung:
                    </Paragraph>
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <ul className="list-none space-y-3">
                        {[
                          'Vé máy bay: Tùy thuộc vào chính sách của hãng hàng không. Một số vé không hoàn tiền hoặc có phí hủy cao.',
                          'Khách sạn: Thường có thể hủy miễn phí trước một thời điểm nhất định (ví dụ: 24-48 giờ trước khi nhận phòng).',
                          'Tour du lịch: Thường yêu cầu thông báo hủy trước và có thể áp dụng phí hủy tùy thuộc vào thời gian hủy.',
                        ].map((item, index) => (
                          <li key={index} className="flex items-start">
                            <div className="h-2 w-2 rounded-full bg-blue-700 mt-2 mr-2 flex-shrink-0"></div>
                            <span className="text-gray-600">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Phí dịch vụ của Vietnam Tickets thường không được hoàn
                      lại, ngay cả khi dịch vụ được hủy.
                    </Paragraph>
                  </div>
                </section>

                <section id="section6" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <UserIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      6. Tài khoản người dùng
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Khi bạn tạo tài khoản trên trang web của chúng tôi, bạn
                      chịu trách nhiệm về việc duy trì tính bảo mật của tài
                      khoản và mật khẩu của mình. Bạn đồng ý chịu trách nhiệm về
                      tất cả các hoạt động diễn ra dưới tài khoản của bạn. Bạn
                      phải thông báo ngay cho chúng tôi về bất kỳ hành vi sử
                      dụng trái phép nào đối với tài khoản của bạn.
                    </Paragraph>
                  </div>
                </section>

                <section id="section7" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <LightBulbIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      7. Quyền sở hữu trí tuệ
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Tất cả nội dung trên trang web, bao gồm nhưng không giới
                      hạn ở văn bản, hình ảnh, đồ họa, logo, biểu tượng, âm
                      thanh, phần mềm và giao diện người dùng, là tài sản của
                      Vietnam Tickets hoặc các bên cấp phép của chúng tôi và
                      được bảo vệ bởi luật sở hữu trí tuệ. Bạn không được sao
                      chép, phân phối, sửa đổi, hiển thị công khai, thực hiện
                      công khai, tái xuất bản, tải xuống, lưu trữ hoặc truyền
                      bất kỳ nội dung nào từ trang web của chúng tôi mà không có
                      sự đồng ý trước bằng văn bản của chúng tôi.
                    </Paragraph>
                  </div>
                </section>

                <section id="section8" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <ShieldCheckIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      8. Giới hạn trách nhiệm
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Vietnam Tickets không chịu trách nhiệm đối với bất kỳ
                      thiệt hại trực tiếp, gián tiếp, ngẫu nhiên, đặc biệt hoặc
                      hậu quả nào phát sinh từ việc sử dụng hoặc không thể sử
                      dụng dịch vụ của chúng tôi, hoặc từ bất kỳ sự chậm trễ
                      hoặc không thực hiện dịch vụ do các nhà cung cấp dịch vụ
                      của chúng tôi (hãng hàng không, khách sạn, v.v.). Chúng
                      tôi không đảm bảo rằng trang web sẽ không có lỗi hoặc gián
                      đoạn.
                    </Paragraph>
                  </div>
                </section>

                <section id="section9" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <ScaleIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      9. Luật áp dụng và giải quyết tranh chấp
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Các Điều khoản dịch vụ này được điều chỉnh và giải thích
                      theo pháp luật Việt Nam. Bất kỳ tranh chấp nào phát sinh
                      từ hoặc liên quan đến các điều khoản này sẽ được giải
                      quyết thông qua thương lượng thiện chí. Nếu không thể giải
                      quyết thông qua thương lượng, tranh chấp sẽ được đưa ra
                      giải quyết tại tòa án có thẩm quyền tại Việt Nam.
                    </Paragraph>
                  </div>
                </section>

                <section id="section10" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <PhoneIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">10. Liên hệ</h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Nếu bạn có bất kỳ câu hỏi nào về các Điều khoản dịch vụ
                      này, vui lòng liên hệ với chúng tôi tại:
                    </Paragraph>
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                      <address className="not-italic space-y-2 text-gray-700">
                        <p className="font-medium">Vietnam Tickets</p>
                        {contactConfig.branches && contactConfig.branches.length > 0 && (
                          <p>{contactConfig.branches[0]?.address || '69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh'}</p>
                        )}
                        {(!contactConfig.branches || contactConfig.branches.length === 0) && (
                          <p>69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh</p>
                        )}
                        <p>
                          Email:{' '}
                          <a
                            href={`mailto:${contactConfig.supportEmail || 'legal@vietnam-tickets.com'}`}
                            className="text-blue-600 hover:underline"
                          >
                            {contactConfig.supportEmail || 'legal@vietnam-tickets.com'}
                          </a>
                        </p>
                        <p>
                          Điện thoại:{' '}
                          <a
                            href={`tel:${contactConfig.mainPhone?.replace(/\s/g, '') || '19003173'}`}
                            className="text-blue-600 hover:underline"
                          >
                            {contactConfig.mainPhone || '1900 3173'}
                          </a>
                        </p>
                      </address>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsTemplate;
