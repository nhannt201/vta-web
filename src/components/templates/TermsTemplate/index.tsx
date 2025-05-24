'use client';
import React, { useState, useEffect } from 'react';
import { NextPage } from 'next';
import { ClockIcon } from '@heroicons/react/24/outline';
import { ContactConfig } from '@/types/siteConfig';

interface TermsSection {
  id: string;
  title: string;
  content: string;
}

interface TermsData {
  title: string;
  description: string;
  keywords: string;
  sections: TermsSection[];
}

interface TermsTemplateProps {
  contactConfig: ContactConfig;
  terms?: TermsData;
}

const TermsTemplate: NextPage<TermsTemplateProps> = ({ contactConfig, terms }) => {
  const [activeSection, setActiveSection] = useState('');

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
  const defaultSections: TermsSection[] = [
    {
      id: 'section1',
      title: 'Chấp nhận điều khoản',
      content: 'Bằng cách truy cập và sử dụng trang web này, bạn xác nhận rằng bạn đã đọc, hiểu và đồng ý tuân theo các Điều khoản dịch vụ này, cũng như Chính sách quyền riêng tư của chúng tôi. Nếu bạn không đồng ý với bất kỳ phần nào của các điều khoản này, vui lòng không sử dụng trang web hoặc dịch vụ của chúng tôi.'
    },
    {
      id: 'section2',
      title: 'Thay đổi điều khoản',
      content: 'Chúng tôi có quyền sửa đổi, cập nhật hoặc thay đổi các Điều khoản dịch vụ này vào bất kỳ lúc nào. Các thay đổi sẽ có hiệu lực ngay khi được đăng trên trang web. Việc bạn tiếp tục sử dụng trang web sau khi những thay đổi được đăng tải đồng nghĩa với việc bạn chấp nhận và đồng ý với những thay đổi đó.'
    },
    {
      id: 'section3',
      title: 'Dịch vụ đặt vé và đặt phòng',
      content: 'Vietnam Tickets cung cấp dịch vụ trung gian để bạn có thể đặt vé máy bay, phòng khách sạn, tour du lịch và các dịch vụ liên quan. Khi bạn đặt vé hoặc dịch vụ qua trang web của chúng tôi:\n\n- Bạn xác nhận rằng bạn đã đọc và đồng ý với các điều khoản và điều kiện của các nhà cung cấp dịch vụ (hãng hàng không, khách sạn, công ty tour, v.v.).\n- Bạn đảm bảo rằng tất cả thông tin cá nhân và thông tin thanh toán bạn cung cấp là chính xác và đầy đủ.\n- Bạn chịu trách nhiệm cung cấp thông tin chính xác về hành khách, bao gồm tên đầy đủ như trong giấy tờ tùy thân được sử dụng khi đi du lịch.\n- Bạn hiểu rằng một khi đặt chỗ được xác nhận và thanh toán, các quy định về thay đổi và hủy bỏ của nhà cung cấp dịch vụ sẽ được áp dụng.'
    },
    {
      id: 'section4',
      title: 'Giá cả và thanh toán',
      content: 'Tất cả giá cả hiển thị trên trang web của chúng tôi là bằng Việt Nam Đồng (VNĐ) và có thể thay đổi mà không cần thông báo trước. Chúng tôi nỗ lực cung cấp thông tin giá chính xác, nhưng không chịu trách nhiệm cho bất kỳ sai sót nào. Việc thanh toán phải được thực hiện đầy đủ tại thời điểm đặt chỗ, trừ khi có quy định khác.\n\nChúng tôi chấp nhận nhiều phương thức thanh toán khác nhau, bao gồm thẻ tín dụng/thẻ ghi nợ, chuyển khoản ngân hàng và các phương thức thanh toán điện tử khác. Bạn đồng ý rằng bạn có quyền sử dụng phương thức thanh toán mà bạn cung cấp.'
    },
    {
      id: 'section5',
      title: 'Chính sách hủy và hoàn tiền',
      content: 'Chính sách hủy và hoàn tiền có thể khác nhau tùy thuộc vào loại dịch vụ và nhà cung cấp. Các điều kiện cụ thể sẽ được hiển thị rõ ràng trong quá trình đặt chỗ và trong xác nhận đặt chỗ của bạn. Nhìn chung:\n\n- Vé máy bay: Tùy thuộc vào chính sách của hãng hàng không. Một số vé không hoàn tiền hoặc có phí hủy cao.\n- Khách sạn: Thường có thể hủy miễn phí trước một thời điểm nhất định (ví dụ: 24-48 giờ trước khi nhận phòng).\n- Tour du lịch: Thường yêu cầu thông báo hủy trước và có thể áp dụng phí hủy tùy thuộc vào thời gian hủy.\n\nPhí dịch vụ của Vietnam Tickets thường không được hoàn lại, ngay cả khi dịch vụ được hủy.'
    },
    {
      id: 'section6',
      title: 'Tài khoản người dùng',
      content: 'Khi bạn tạo tài khoản trên trang web của chúng tôi, bạn chịu trách nhiệm về việc duy trì tính bảo mật của tài khoản và mật khẩu của mình. Bạn đồng ý chịu trách nhiệm về tất cả các hoạt động diễn ra dưới tài khoản của bạn. Bạn phải thông báo ngay cho chúng tôi về bất kỳ hành vi sử dụng trái phép nào đối với tài khoản của bạn.'
    },
    {
      id: 'section7',
      title: 'Quyền sở hữu trí tuệ',
      content: 'Tất cả nội dung trên trang web, bao gồm nhưng không giới hạn ở văn bản, hình ảnh, đồ họa, logo, biểu tượng, âm thanh, phần mềm và giao diện người dùng, là tài sản của Vietnam Tickets hoặc các bên cấp phép của chúng tôi và được bảo vệ bởi luật sở hữu trí tuệ. Bạn không được sao chép, phân phối, sửa đổi, hiển thị công khai, thực hiện công khai, tái xuất bản, tải xuống, lưu trữ hoặc truyền bất kỳ nội dung nào từ trang web của chúng tôi mà không có sự đồng ý trước bằng văn bản của chúng tôi.'
    },
    {
      id: 'section8',
      title: 'Giới hạn trách nhiệm',
      content: 'Vietnam Tickets không chịu trách nhiệm đối với bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên, đặc biệt hoặc hậu quả nào phát sinh từ việc sử dụng hoặc không thể sử dụng dịch vụ của chúng tôi, hoặc từ bất kỳ sự chậm trễ hoặc không thực hiện dịch vụ do các nhà cung cấp dịch vụ của chúng tôi (hãng hàng không, khách sạn, v.v.). Chúng tôi không đảm bảo rằng trang web sẽ không có lỗi hoặc gián đoạn.'
    },
    {
      id: 'section9',
      title: 'Luật áp dụng và giải quyết tranh chấp',
      content: 'Các Điều khoản dịch vụ này sẽ được điều chỉnh và giải thích theo pháp luật Việt Nam. Mọi tranh chấp phát sinh từ hoặc liên quan đến việc sử dụng trang web hoặc các Điều khoản dịch vụ này sẽ được giải quyết thông qua thương lượng thiện chí. Nếu không thể giải quyết được thông qua thương lượng, tranh chấp sẽ được giải quyết thông qua các cơ quan tài phán có thẩm quyền tại Việt Nam.'
    }
  ];

  // Use sections from API or default sections if none provided
  const sections = terms?.sections && terms.sections.length > 0
    ? terms.sections
    : defaultSections;

  return (
    <article className="min-h-screen flex flex-col">
      <main className="flex-grow pb-12 bg-gray-50">
        <div className="container px-4 sm:px-6 lg:px-8 relative">
          {/* Table of Contents - Floating on desktop (Now in nav element) */}
          <nav className="lg:sticky lg:top-24 lg:float-left lg:w-64 bg-white rounded-lg shadow-md p-4 mb-6 mr-8 hidden lg:block" aria-label="Table of contents">
            <h2 className="text-base font-bold mb-4 text-gray-800 border-b pb-2" id="table-of-contents">
              Mục lục
            </h2>
            <ul className="space-y-2">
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

          {/* Mobile Table of Contents (Now in nav element) */}
          <nav className="lg:hidden mb-6 bg-white rounded-lg shadow-md p-3 overflow-x-auto" aria-label="Mobile table of contents">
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
          <div className="lg:ml-80 pt-2 lg:pt-8">
            <div className="max-w-5xl bg-white p-4 sm:p-6 lg:p-8 rounded-lg shadow-md mb-6">
              <h1 className="text-xl sm:text-2xl lg:text-3xl mb-4 sm:mb-6 text-gray-800">
                {terms?.title || "Điều khoản dịch vụ"}
              </h1>

              <div className="flex items-center mb-5 sm:mb-8 text-gray-500 border-b pb-3 sm:pb-4">
                <ClockIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" aria-hidden="true" />
                <time dateTime={new Date().toISOString()} className="text-sm">Cập nhật lần cuối: {new Date().toLocaleDateString('vi-VN')}</time>
              </div>

              <div className="mb-6 sm:mb-8 text-gray-600 leading-relaxed text-sm sm:text-base">
                {terms?.description ||
                  "Chào mừng bạn đến với Vietnam Tickets. Vui lòng đọc kỹ các Điều khoản dịch vụ này trước khi sử dụng trang web và dịch vụ của chúng tôi. Bằng việc truy cập hoặc sử dụng trang web và dịch vụ của chúng tôi, bạn đồng ý bị ràng buộc bởi các điều khoản và điều kiện này."}
              </div>

              <div className="space-y-8 sm:space-y-12">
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
                      {section.content.includes('\n') ? (
                        // Handle multi-line content with lists
                        section.content.split('\n\n').map((paragraph, i) => (
                          <React.Fragment key={i}>
                            {paragraph.startsWith('-') ? (
                              <ul className="list-none space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                                {paragraph.split('\n').map((item, j) => (
                                  <li key={j} className="flex items-start">
                                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 mr-2 sm:mr-3" aria-hidden="true">
                                      <span className="text-blue-600 font-medium text-xs sm:text-sm">
                                        {j + 1}
                                      </span>
                                    </div>
                                    <span className="text-gray-600 text-sm sm:text-base">{item.replace('-', '').trim()}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-gray-600 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
                                {paragraph}
                              </p>
                            )}
                          </React.Fragment>
                        ))
                      ) : (
                        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                          {section.content}
                        </p>
                      )}
                    </div>
                  </section>
                ))}

                {/* Contact Information - Always at the end but not a numbered section */}
                <section id="contact" className="border-t pt-6 sm:pt-8 mt-10 sm:mt-16">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-gray-800">Liên hệ với chúng tôi</h2>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                    Nếu bạn có bất kỳ câu hỏi nào về các Điều khoản dịch vụ này, vui lòng liên hệ với chúng tôi tại:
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
                          href={`mailto:${contactConfig.supportEmail || 'info@vietnam-tickets.com'}`}
                          className="text-blue-600 hover:underline"
                        >
                          {contactConfig.supportEmail || 'info@vietnam-tickets.com'}
                        </a>
                      </p>
                      <p>
                        Điện thoại:{' '}
                        <a
                          href={`tel:${contactConfig.mainPhone?.replace(/\s/g, '') || '0283936202'}`}
                          className="text-blue-600 hover:underline"
                        >
                          {contactConfig.mainPhone || '028 3936 2020'}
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

export default TermsTemplate;
