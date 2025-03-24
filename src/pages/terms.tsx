import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import Newsletter from '@/components/organisms/Newsletter';
import { Title, Paragraph } from '@/components/atoms/Typography';
import { siteConfig } from '@/config/site';

const TermsPage: NextPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>{`Điều khoản dịch vụ - ${siteConfig.name}`}</title>
        <meta name="description" content="Điều khoản dịch vụ của Vietnam Tickets" />
      </Head>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <Title className="mb-6 text-center">Điều khoản dịch vụ</Title>
            
            <Paragraph className="mb-6">
              Cập nhật lần cuối: 01/06/2023
            </Paragraph>
            
            <Paragraph className="mb-6">
              Chào mừng bạn đến với Vietnam Tickets. Vui lòng đọc kỹ các Điều khoản dịch vụ này trước khi sử dụng trang web và dịch vụ của chúng tôi. Bằng việc truy cập hoặc sử dụng trang web và dịch vụ của chúng tôi, bạn đồng ý bị ràng buộc bởi các điều khoản và điều kiện này.
            </Paragraph>
            
            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-bold mb-4">1. Chấp nhận điều khoản</h2>
                <Paragraph>
                  Bằng cách truy cập và sử dụng trang web này, bạn xác nhận rằng bạn đã đọc, hiểu và đồng ý tuân theo các Điều khoản dịch vụ này, cũng như Chính sách quyền riêng tư của chúng tôi. Nếu bạn không đồng ý với bất kỳ phần nào của các điều khoản này, vui lòng không sử dụng trang web hoặc dịch vụ của chúng tôi.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">2. Thay đổi điều khoản</h2>
                <Paragraph>
                  Chúng tôi có quyền sửa đổi, cập nhật hoặc thay đổi các Điều khoản dịch vụ này vào bất kỳ lúc nào. Các thay đổi sẽ có hiệu lực ngay khi được đăng trên trang web. Việc bạn tiếp tục sử dụng trang web sau khi những thay đổi được đăng tải đồng nghĩa với việc bạn chấp nhận và đồng ý với những thay đổi đó.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">3. Dịch vụ đặt vé và đặt phòng</h2>
                <Paragraph>
                  Vietnam Tickets cung cấp dịch vụ trung gian để bạn có thể đặt vé máy bay, phòng khách sạn, tour du lịch và các dịch vụ liên quan. Khi bạn đặt vé hoặc dịch vụ qua trang web của chúng tôi:
                </Paragraph>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Bạn xác nhận rằng bạn đã đọc và đồng ý với các điều khoản và điều kiện của các nhà cung cấp dịch vụ (hãng hàng không, khách sạn, công ty tour, v.v.).</li>
                  <li>Bạn đảm bảo rằng tất cả thông tin cá nhân và thông tin thanh toán bạn cung cấp là chính xác và đầy đủ.</li>
                  <li>Bạn chịu trách nhiệm cung cấp thông tin chính xác về hành khách, bao gồm tên đầy đủ như trong giấy tờ tùy thân được sử dụng khi đi du lịch.</li>
                  <li>Bạn hiểu rằng một khi đặt chỗ được xác nhận và thanh toán, các quy định về thay đổi và hủy bỏ của nhà cung cấp dịch vụ sẽ được áp dụng.</li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">4. Giá cả và thanh toán</h2>
                <Paragraph>
                  Tất cả giá cả hiển thị trên trang web của chúng tôi là bằng Việt Nam Đồng (VNĐ) và có thể thay đổi mà không cần thông báo trước. Chúng tôi nỗ lực cung cấp thông tin giá chính xác, nhưng không chịu trách nhiệm cho bất kỳ sai sót nào. Việc thanh toán phải được thực hiện đầy đủ tại thời điểm đặt chỗ, trừ khi có quy định khác.
                </Paragraph>
                <Paragraph className="mt-2">
                  Chúng tôi chấp nhận nhiều phương thức thanh toán khác nhau, bao gồm thẻ tín dụng/thẻ ghi nợ, chuyển khoản ngân hàng và các phương thức thanh toán điện tử khác. Bạn đồng ý rằng bạn có quyền sử dụng phương thức thanh toán mà bạn cung cấp.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">5. Chính sách hủy và hoàn tiền</h2>
                <Paragraph>
                  Chính sách hủy và hoàn tiền có thể khác nhau tùy thuộc vào loại dịch vụ và nhà cung cấp. Các điều kiện cụ thể sẽ được hiển thị rõ ràng trong quá trình đặt chỗ và trong xác nhận đặt chỗ của bạn. Nhìn chung:
                </Paragraph>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Vé máy bay: Tùy thuộc vào chính sách của hãng hàng không. Một số vé không hoàn tiền hoặc có phí hủy cao.</li>
                  <li>Khách sạn: Thường có thể hủy miễn phí trước một thời điểm nhất định (ví dụ: 24-48 giờ trước khi nhận phòng).</li>
                  <li>Tour du lịch: Thường yêu cầu thông báo hủy trước và có thể áp dụng phí hủy tùy thuộc vào thời gian hủy.</li>
                </ul>
                <Paragraph className="mt-2">
                  Phí dịch vụ của Vietnam Tickets thường không được hoàn lại, ngay cả khi dịch vụ được hủy.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">6. Tài khoản người dùng</h2>
                <Paragraph>
                  Khi bạn tạo tài khoản trên trang web của chúng tôi, bạn chịu trách nhiệm về việc duy trì tính bảo mật của tài khoản và mật khẩu của mình. Bạn đồng ý chịu trách nhiệm về tất cả các hoạt động diễn ra dưới tài khoản của bạn. Bạn phải thông báo ngay cho chúng tôi về bất kỳ hành vi sử dụng trái phép nào đối với tài khoản của bạn.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">7. Quyền sở hữu trí tuệ</h2>
                <Paragraph>
                  Tất cả nội dung trên trang web, bao gồm nhưng không giới hạn ở văn bản, hình ảnh, đồ họa, logo, biểu tượng, âm thanh, phần mềm và giao diện người dùng, là tài sản của Vietnam Tickets hoặc các bên cấp phép của chúng tôi và được bảo vệ bởi luật sở hữu trí tuệ. Bạn không được sao chép, phân phối, sửa đổi, hiển thị công khai, thực hiện công khai, tái xuất bản, tải xuống, lưu trữ hoặc truyền bất kỳ nội dung nào từ trang web của chúng tôi mà không có sự đồng ý trước bằng văn bản của chúng tôi.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">8. Giới hạn trách nhiệm</h2>
                <Paragraph>
                  Vietnam Tickets không chịu trách nhiệm đối với bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên, đặc biệt hoặc hậu quả nào phát sinh từ việc sử dụng hoặc không thể sử dụng dịch vụ của chúng tôi, hoặc từ bất kỳ sự chậm trễ hoặc không thực hiện dịch vụ do các nhà cung cấp dịch vụ của chúng tôi (hãng hàng không, khách sạn, v.v.). Chúng tôi không đảm bảo rằng trang web sẽ không có lỗi hoặc gián đoạn.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">9. Luật áp dụng và giải quyết tranh chấp</h2>
                <Paragraph>
                  Các Điều khoản dịch vụ này được điều chỉnh và giải thích theo pháp luật Việt Nam. Bất kỳ tranh chấp nào phát sinh từ hoặc liên quan đến các điều khoản này sẽ được giải quyết thông qua thương lượng thiện chí. Nếu không thể giải quyết thông qua thương lượng, tranh chấp sẽ được đưa ra giải quyết tại tòa án có thẩm quyền tại Việt Nam.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">10. Liên hệ</h2>
                <Paragraph>
                  Nếu bạn có bất kỳ câu hỏi nào về các Điều khoản dịch vụ này, vui lòng liên hệ với chúng tôi tại:
                </Paragraph>
                <address className="mt-2 not-italic">
                  <p>Vietnam Tickets</p>
                  <p>69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh</p>
                  <p>Email: legal@vietnam-tickets.com</p>
                  <p>Điện thoại: 1900 3173</p>
                </address>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Newsletter />
      <Footer />
    </div>
  );
};

export default TermsPage;
