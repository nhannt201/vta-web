'use client';
import React, { useState, useEffect } from 'react';
import { NextPage } from 'next';
import { ClockIcon } from '@heroicons/react/24/outline';
import { ContactConfig } from '@/types/siteConfig';

interface PrivacyPolicySection {
  id: string;
  title: string;
  content: string;
}

interface PrivacyPolicyData {
  title: string;
  description: string;
  keywords: string;
  sections: PrivacyPolicySection[];
}

interface PrivacyPolicyTemplateProps {
  contactConfig: ContactConfig;
  privacyPolicy?: PrivacyPolicyData;
}

const PrivacyPolicyTemplate: NextPage<PrivacyPolicyTemplateProps> = ({
  contactConfig,
  privacyPolicy,
}) => {
  const [activeSection, setActiveSection] = useState('');
  const [currentDate] = useState(new Date()); // Store current date to avoid hydration issues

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

  // Default sections when no sections are provided
  const defaultSections: PrivacyPolicySection[] = [
    {
      id: 'section1',
      title: 'Thông tin chúng tôi thu thập',
      content: 'Chúng tôi thu thập các thông tin cá nhân như tên, địa chỉ email, số điện thoại và địa chỉ khi bạn đăng ký hoặc sử dụng dịch vụ của chúng tôi. Chúng tôi cũng thu thập thông tin về thiết bị, hệ điều hành, trình duyệt và cách bạn tương tác với trang web của chúng tôi.',
    },
    {
      id: 'section2',
      title: 'Cách chúng tôi sử dụng thông tin',
      content: 'Chúng tôi sử dụng thông tin của bạn để cung cấp dịch vụ, xử lý thanh toán, gửi thông báo quan trọng, cải thiện dịch vụ và trải nghiệm người dùng. Chúng tôi cũng có thể sử dụng thông tin để gửi các thông tin tiếp thị và khuyến mãi (nếu bạn đã đồng ý nhận).',
    },
    {
      id: 'section3',
      title: 'Chia sẻ thông tin',
      content: 'Chúng tôi có thể chia sẻ thông tin của bạn với các đối tác cung cấp dịch vụ (như hãng hàng không, khách sạn), nhà cung cấp dịch vụ thanh toán, và các bên thứ ba khác khi cần thiết để cung cấp dịch vụ cho bạn. Chúng tôi cũng có thể chia sẻ thông tin khi pháp luật yêu cầu.',
    },
    {
      id: 'section4',
      title: 'Bảo mật thông tin',
      content: 'Chúng tôi áp dụng các biện pháp bảo mật hợp lý để bảo vệ thông tin cá nhân của bạn khỏi việc truy cập, sử dụng hoặc tiết lộ trái phép. Chúng tôi sử dụng mã hóa SSL để bảo vệ dữ liệu nhạy cảm trong quá trình truyền tải.',
    },
    {
      id: 'section5',
      title: 'Quyền của bạn',
      content: 'Bạn có quyền truy cập, chỉnh sửa hoặc xóa thông tin cá nhân của mình. Bạn cũng có thể hạn chế hoặc phản đối việc xử lý thông tin trong một số trường hợp. Để thực hiện các quyền này, vui lòng liên hệ với chúng tôi theo thông tin liên hệ bên dưới.',
    },
    {
      id: 'section6',
      title: 'Cookie và công nghệ tương tự',
      content: 'Chúng tôi sử dụng cookie và các công nghệ tương tự để cải thiện trải nghiệm của bạn, ghi nhớ tùy chọn, phân tích lưu lượng truy cập và cá nhân hóa nội dung. Bạn có thể quản lý tùy chọn cookie thông qua cài đặt trình duyệt của mình.',
    },
    {
      id: 'section7',
      title: 'Thay đổi đối với Chính sách',
      content: 'Chúng tôi có thể cập nhật Chính sách Quyền riêng tư này theo thời gian. Chúng tôi sẽ thông báo cho bạn về những thay đổi quan trọng bằng cách đăng thông báo trên trang web của chúng tôi hoặc gửi email trực tiếp cho bạn.',
    }
  ];

  // Use sections from API or default sections if none provided
  const sections = privacyPolicy?.sections && privacyPolicy.sections.length > 0
    ? privacyPolicy.sections
    : defaultSections;

  // Format date for consistent server/client rendering
  const formattedDate = () => {
    try {
      return currentDate.toLocaleDateString('vi-VN');
    } catch {
      return currentDate.toLocaleDateString();
    }
  };

  return (
    <article className="min-h-screen flex flex-col">
      <main className="flex-grow pb-8 bg-gray-50">
        <div className="container px-4 sm:px-6 lg:px-8 relative">
          {/* Desktop Table of Contents */}
          <nav className="lg:sticky lg:top-24 lg:float-left lg:w-64 bg-white rounded-lg shadow-md p-4 mb-6 mr-8 hidden lg:block" aria-label="Table of contents">
            {/* Changed from h2 to div to hide from semantic structure for SEO */}
            <div className="text-base font-bold mb-4 text-gray-800 border-b pb-2" aria-hidden="true">
              Mục lục
            </div>
            <ul className="space-y-2" aria-labelledby="contents-label">
              {/* Hidden screen reader heading for accessibility */}
              <span id="contents-label" className="sr-only">Mục lục</span>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(section.id);
                    }}
                    className={`flex items-center w-full text-left p-2 rounded-md transition-colors ${activeSection === section.id
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    aria-current={activeSection === section.id ? "true" : "false"}
                  >
                    <span className="mr-2 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="text-sm">{section.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Table of Contents - horizontal scrollable list */}
          <nav className="lg:hidden mb-6 bg-white rounded-lg shadow-md p-3 overflow-x-auto" aria-label="Mobile table of contents">
            <span className="sr-only">Mục lục</span>
            <div className="flex space-x-3 pb-1">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(section.id);
                  }}
                  className={`flex flex-col items-center justify-center min-w-[85px] p-2 rounded-md transition-colors ${activeSection === section.id
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  aria-current={activeSection === section.id ? "true" : "false"}
                >
                  <span className="mb-1.5 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="text-xs text-center line-clamp-2">{section.title}</span>
                </a>
              ))}
            </div>
          </nav>

          {/* Main Content */}
          <div className="lg:ml-80 pt-2 lg:pt-4">
            <div className="max-w-5xl bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6">
              <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-800">
                {privacyPolicy?.title || 'Chính sách quyền riêng tư'}
              </h1>

              <div className="flex items-center mb-5 text-gray-500 border-b pb-3">
                <ClockIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" aria-hidden="true" />
                {/* Fix hydration mismatch by using a fixed date format from state */}
                <span className="text-sm">Cập nhật lần cuối: {formattedDate()}</span>
              </div>

              <div className="mb-6 sm:mb-8 text-gray-600 leading-relaxed text-sm sm:text-base">
                {privacyPolicy?.description ||
                  'Chào mừng bạn đến với Chính sách Quyền riêng tư của Vietnam Tickets. Chúng tôi tôn trọng quyền riêng tư của bạn và cam kết bảo vệ thông tin cá nhân của bạn. Chính sách Quyền riêng tư này mô tả cách chúng tôi thu thập, sử dụng, chia sẻ và bảo vệ thông tin cá nhân của bạn khi bạn sử dụng trang web và dịch vụ của chúng tôi.'}
              </div>

              <div className="space-y-8 sm:space-y-12">
                {/* Dynamic sections */}
                {sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 transition-all duration-300"
                  >
                    <h2 className="flex items-center mb-3 sm:mb-4 text-blue-600 text-lg sm:text-xl md:text-2xl font-bold">
                      <span className="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-100 text-blue-600 mr-2 sm:mr-3 text-base sm:text-lg font-semibold" aria-hidden="true">
                        {index + 1}
                      </span>
                      {section.title}
                    </h2>
                    <div className="ml-8 sm:ml-11">
                      <div className="text-gray-600 leading-relaxed text-sm sm:text-base">
                        {section.content}
                      </div>
                    </div>
                  </section>
                ))}

                {/* Contact Information - Always at the end but not a numbered section */}
                <section id="contact" className="border-t pt-6 sm:pt-8 mt-10 sm:mt-16">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-gray-800">Liên hệ với chúng tôi</h2>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                    Nếu bạn có bất kỳ câu hỏi nào về Chính sách Quyền riêng tư này hoặc cách chúng tôi xử lý thông tin cá nhân của bạn,
                    vui lòng liên hệ với chúng tôi tại:
                  </p>
                  <div className="bg-blue-50 p-4 sm:p-6 rounded-lg border border-blue-100">
                    <address className="not-italic space-y-2 text-gray-700 text-sm sm:text-base">
                      <p className="font-medium">Vietnam Tickets</p>
                      {contactConfig.branches && contactConfig.branches.length > 0 ? (
                        <p>{contactConfig.branches[0]?.address || '69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh'}</p>
                      ) : (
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
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </article>
  );
};

export default PrivacyPolicyTemplate;