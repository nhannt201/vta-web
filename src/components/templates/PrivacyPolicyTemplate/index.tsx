'use client';
import React, { useState, useEffect } from 'react';
import { NextPage } from 'next';
import { Title, Paragraph } from '@/components/atoms/Typography';
import {
  ClockIcon,
  UserIcon,
  ServerIcon,
  CogIcon,
  LockClosedIcon,
  DocumentDuplicateIcon,
  PhoneIcon,
  FingerPrintIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

interface ContactConfig {
  branches?: any[];
  faqItems?: any[];
  messengerUrl?: string;
  supportEmail?: string;
  mainPhone?: string;
}

interface PrivacyPolicyTemplateProps {
  contactConfig: ContactConfig;
}

const PrivacyPolicyTemplate: NextPage<PrivacyPolicyTemplateProps> = ({
  contactConfig,
}) => {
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
      title: 'Thông tin chúng tôi thu thập',
      icon: <FingerPrintIcon className="w-6 h-6" />,
    },
    {
      id: 'section2',
      title: 'Cách chúng tôi sử dụng thông tin',
      icon: <CogIcon className="w-6 h-6" />,
    },
    {
      id: 'section3',
      title: 'Chia sẻ thông tin',
      icon: <ServerIcon className="w-6 h-6" />,
    },
    {
      id: 'section4',
      title: 'Bảo mật thông tin',
      icon: <LockClosedIcon className="w-6 h-6" />,
    },
    {
      id: 'section5',
      title: 'Quyền của bạn',
      icon: <UserIcon className="w-6 h-6" />,
    },
    {
      id: 'section6',
      title: 'Cookie và công nghệ tương tự',
      icon: <DocumentDuplicateIcon className="w-6 h-6" />,
    },
    {
      id: 'section7',
      title: 'Thay đổi đối với Chính sách',
      icon: <ArrowPathIcon className="w-6 h-6" />,
    },
    {
      id: 'section8',
      title: 'Liên hệ với chúng tôi',
      icon: <PhoneIcon className="w-6 h-6" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow pb-8 bg-gray-50">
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
          <div className="lg:ml-80 pt-4">
            <div className="max-w-5xl bg-white p-6 rounded-lg shadow-md mb-6">
              <Title className="text-2xl font-bold mb-6 text-gray-800">
                Chính sách quyền riêng tư
              </Title>

              <div className="flex items-center mb-6 text-gray-500 border-b pb-4">
                <ClockIcon className="w-5 h-5 mr-2" />
                <span>Cập nhật lần cuối: 01/06/2023</span>
              </div>

              <Paragraph className="mb-8 text-gray-600 leading-relaxed">
                Chào mừng bạn đến với Chính sách Quyền riêng tư của Vietnam
                Tickets. Chúng tôi tôn trọng quyền riêng tư của bạn và cam kết
                bảo vệ thông tin cá nhân của bạn. Chính sách Quyền riêng tư này
                mô tả cách chúng tôi thu thập, sử dụng, chia sẻ và bảo vệ thông
                tin cá nhân của bạn khi bạn sử dụng trang web và dịch vụ của
                chúng tôi.
              </Paragraph>

              <div className="space-y-12">
                <section
                  id="section1"
                  className="scroll-mt-24 transition-all duration-300"
                >
                  <div className="flex items-center mb-4 text-blue-600">
                    <FingerPrintIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      1. Thông tin chúng tôi thu thập
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Chúng tôi có thể thu thập các loại thông tin sau đây:
                    </Paragraph>
                    <div className="space-y-4">
                      {[
                        {
                          title: 'Thông tin cá nhân',
                          description:
                            'Tên, địa chỉ email, số điện thoại, địa chỉ, ngày sinh, giới tính, quốc tịch, thông tin hộ chiếu/CMND, và các thông tin cá nhân khác mà bạn cung cấp khi đăng ký tài khoản, đặt vé hoặc liên hệ với chúng tôi.',
                        },
                        {
                          title: 'Thông tin thanh toán',
                          description:
                            'Chi tiết thẻ tín dụng/thẻ ghi nợ, thông tin tài khoản ngân hàng và các thông tin thanh toán khác khi bạn mua sản phẩm hoặc dịch vụ từ chúng tôi.',
                        },
                        {
                          title: 'Thông tin về thiết bị và truy cập',
                          description:
                            'Địa chỉ IP, loại trình duyệt, thiết bị bạn sử dụng, thời gian truy cập, URL được tham chiếu, hoạt động trên trang web của chúng tôi, và dữ liệu tương tự khác.',
                        },
                        {
                          title: 'Thông tin về vị trí',
                          description:
                            'Dữ liệu về vị trí địa lý của bạn, có thể được thu thập khi bạn sử dụng ứng dụng di động của chúng tôi hoặc khi bạn cho phép chia sẻ vị trí của mình.',
                        },
                      ].map((item, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-lg">
                          <h3 className="font-medium text-blue-600 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section id="section2" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <CogIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      2. Cách chúng tôi sử dụng thông tin của bạn
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Chúng tôi sử dụng thông tin cá nhân của bạn cho các mục
                      đích sau:
                    </Paragraph>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {[
                        'Xử lý và hoàn tất đơn đặt vé máy bay, khách sạn, tour du lịch và các dịch vụ khác',
                        'Quản lý tài khoản của bạn và cung cấp dịch vụ khách hàng',
                        'Gửi thông báo về các thay đổi trong lịch trình chuyến bay hoặc sự cố',
                        'Cung cấp thông tin về ưu đãi, khuyến mãi và dịch vụ mới (nếu bạn đồng ý)',
                        'Phân tích và cải thiện trang web và dịch vụ của chúng tôi',
                        'Xác minh danh tính và ngăn chặn gian lận hoặc hoạt động bất hợp pháp',
                      ].map((item, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 mr-3">
                            <span className="text-blue-600 font-medium text-sm">
                              {index + 1}
                            </span>
                          </div>
                          <span className="text-gray-600">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section id="section3" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <ServerIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">3. Chia sẻ thông tin</h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Chúng tôi có thể chia sẻ thông tin cá nhân của bạn với:
                    </Paragraph>
                    <div className="space-y-4">
                      {[
                        {
                          title: 'Đối tác cung cấp dịch vụ',
                          description:
                            'Hãng hàng không, khách sạn, công ty tour, và các nhà cung cấp dịch vụ khác để hoàn tất việc đặt chỗ của bạn.',
                        },
                        {
                          title: 'Nhà cung cấp dịch vụ bên thứ ba',
                          description:
                            'Công ty xử lý thanh toán, công ty phân tích dữ liệu, và các đơn vị khác giúp chúng tôi cung cấp dịch vụ.',
                        },
                        {
                          title: 'Cơ quan chính phủ',
                          description:
                            'Khi pháp luật yêu cầu hoặc để bảo vệ quyền, tài sản hoặc an toàn của chúng tôi hoặc người khác.',
                        },
                      ].map((item, index) => (
                        <div key={index} className="flex">
                          <div className="flex-shrink-0 w-1 bg-blue-500 rounded-l-lg"></div>
                          <div className="flex-grow bg-blue-50 p-4 rounded-r-lg">
                            <h3 className="font-medium text-blue-600 mb-1">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section id="section4" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <LockClosedIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">4. Bảo mật thông tin</h2>
                  </div>
                  <div className="ml-11">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-lg">
                      <Paragraph className="text-gray-600 leading-relaxed">
                        Chúng tôi thực hiện các biện pháp bảo mật thích hợp để
                        bảo vệ thông tin cá nhân của bạn khỏi mất mát, truy cập,
                        sử dụng, thay đổi hoặc tiết lộ trái phép. Tuy nhiên,
                        không có phương thức truyền qua internet hoặc lưu trữ
                        điện tử nào là an toàn 100%. Do đó, mặc dù chúng tôi nỗ
                        lực bảo vệ thông tin cá nhân của bạn, chúng tôi không
                        thể đảm bảo tính bảo mật tuyệt đối.
                      </Paragraph>
                    </div>
                  </div>
                </section>

                <section id="section5" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <UserIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">5. Quyền của bạn</h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Tùy thuộc vào luật pháp địa phương, bạn có thể có các
                      quyền sau liên quan đến thông tin cá nhân của mình:
                    </Paragraph>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {[
                        'Quyền truy cập vào thông tin cá nhân của bạn',
                        'Quyền yêu cầu sửa đổi hoặc cập nhật thông tin không chính xác',
                        'Quyền yêu cầu xóa thông tin trong một số trường hợp',
                        'Quyền hạn chế hoặc phản đối việc xử lý thông tin',
                        'Quyền di chuyển dữ liệu sang nhà cung cấp dịch vụ khác',
                        'Quyền rút lại sự đồng ý (khi việc xử lý dựa trên sự đồng ý)',
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="bg-white p-4 border border-gray-100 rounded-lg shadow-sm"
                        >
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                              <span className="text-blue-600 font-medium">
                                {index + 1}
                              </span>
                            </div>
                            <span className="text-gray-700">{item}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Để thực hiện bất kỳ quyền nào trong số này, vui lòng liên
                      hệ với chúng tôi theo thông tin dưới đây.
                    </Paragraph>
                  </div>
                </section>

                <section id="section6" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <DocumentDuplicateIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      6. Cookie và công nghệ tương tự
                    </h2>
                  </div>
                  <div className="ml-11">
                    <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-lg">
                      <Paragraph className="text-gray-600 leading-relaxed">
                        Chúng tôi sử dụng cookie và các công nghệ tương tự để
                        thu thập thông tin và cải thiện trải nghiệm của bạn trên
                        trang web của chúng tôi. Bạn có thể quản lý cài đặt
                        cookie thông qua trình duyệt web của mình.
                      </Paragraph>
                    </div>
                  </div>
                </section>

                <section id="section7" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <ArrowPathIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      7. Thay đổi đối với Chính sách Quyền riêng tư
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed">
                      Chúng tôi có thể cập nhật Chính sách Quyền riêng tư này
                      theo thời gian để phản ánh các thay đổi trong thực tiễn xử
                      lý thông tin của chúng tôi. Nếu chúng tôi thực hiện các
                      thay đổi quan trọng, chúng tôi sẽ thông báo cho bạn bằng
                      cách đăng thông báo nổi bật trên trang web của chúng tôi
                      hoặc gửi email trực tiếp cho bạn.
                    </Paragraph>
                  </div>
                </section>

                <section id="section8" className="scroll-mt-24">
                  <div className="flex items-center mb-4 text-blue-600">
                    <PhoneIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-bold">
                      8. Liên hệ với chúng tôi
                    </h2>
                  </div>
                  <div className="ml-11">
                    <Paragraph className="text-gray-600 leading-relaxed mb-4">
                      Nếu bạn có bất kỳ câu hỏi nào về Chính sách Quyền riêng tư
                      này hoặc cách chúng tôi xử lý thông tin cá nhân của bạn,
                      vui lòng liên hệ với chúng tôi tại:
                    </Paragraph>
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                      <address className="not-italic space-y-2 text-gray-700">
                        <p className="font-medium">Vietnam Tickets</p>
                        {contactConfig.branches && contactConfig.branches.length > 0 && (
                          <p>{contactConfig.branches[0]?.address || '69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh'}</p>
                        )}
                        {!contactConfig.branches || contactConfig.branches.length === 0 && (
                          <p>69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh</p>
                        )}
                        <p>
                          Email:{' '}
                          <a
                            href={`mailto:${contactConfig.supportEmail || 'privacy@vietnam-tickets.com'}`}
                            className="text-blue-600 hover:underline"
                          >
                            {contactConfig.supportEmail || 'privacy@vietnam-tickets.com'}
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

export default PrivacyPolicyTemplate;
