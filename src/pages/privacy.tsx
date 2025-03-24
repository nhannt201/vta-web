import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import Newsletter from '@/components/organisms/Newsletter';
import { Title, Paragraph } from '@/components/atoms/Typography';
import { siteConfig } from '@/config/site';

const PrivacyPolicyPage: NextPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>{`Chính sách quyền riêng tư - ${siteConfig.name}`}</title>
        <meta name="description" content="Chính sách quyền riêng tư của Vietnam Tickets" />
      </Head>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <Title className="mb-6 text-center">Chính sách quyền riêng tư</Title>
            
            <Paragraph className="mb-6">
              Cập nhật lần cuối: 01/06/2023
            </Paragraph>
            
            <Paragraph className="mb-6">
              Chào mừng bạn đến với Chính sách Quyền riêng tư của Vietnam Tickets. Chúng tôi tôn trọng quyền riêng tư của bạn và cam kết bảo vệ thông tin cá nhân của bạn. Chính sách Quyền riêng tư này mô tả cách chúng tôi thu thập, sử dụng, chia sẻ và bảo vệ thông tin cá nhân của bạn khi bạn sử dụng trang web và dịch vụ của chúng tôi.
            </Paragraph>
            
            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-bold mb-4">1. Thông tin chúng tôi thu thập</h2>
                <Paragraph>
                  Chúng tôi có thể thu thập các loại thông tin sau đây:
                </Paragraph>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>
                    <strong>Thông tin cá nhân:</strong> Tên, địa chỉ email, số điện thoại, địa chỉ, ngày sinh, giới tính, quốc tịch, thông tin hộ chiếu/CMND, và các thông tin cá nhân khác mà bạn cung cấp khi đăng ký tài khoản, đặt vé hoặc liên hệ với chúng tôi.
                  </li>
                  <li>
                    <strong>Thông tin thanh toán:</strong> Chi tiết thẻ tín dụng/thẻ ghi nợ, thông tin tài khoản ngân hàng và các thông tin thanh toán khác khi bạn mua sản phẩm hoặc dịch vụ từ chúng tôi.
                  </li>
                  <li>
                    <strong>Thông tin về thiết bị và truy cập:</strong> Địa chỉ IP, loại trình duyệt, thiết bị bạn sử dụng, thời gian truy cập, URL được tham chiếu, hoạt động trên trang web của chúng tôi, và dữ liệu tương tự khác.
                  </li>
                  <li>
                    <strong>Thông tin về vị trí:</strong> Dữ liệu về vị trí địa lý của bạn, có thể được thu thập khi bạn sử dụng ứng dụng di động của chúng tôi hoặc khi bạn cho phép chia sẻ vị trí của mình.
                  </li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">2. Cách chúng tôi sử dụng thông tin của bạn</h2>
                <Paragraph>
                  Chúng tôi sử dụng thông tin cá nhân của bạn cho các mục đích sau:
                </Paragraph>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Xử lý và hoàn tất đơn đặt vé máy bay, khách sạn, tour du lịch và các dịch vụ khác</li>
                  <li>Quản lý tài khoản của bạn và cung cấp dịch vụ khách hàng</li>
                  <li>Gửi thông báo về các thay đổi trong lịch trình chuyến bay hoặc sự cố</li>
                  <li>Cung cấp thông tin về ưu đãi, khuyến mãi và dịch vụ mới (nếu bạn đồng ý)</li>
                  <li>Phân tích và cải thiện trang web và dịch vụ của chúng tôi</li>
                  <li>Xác minh danh tính và ngăn chặn gian lận hoặc hoạt động bất hợp pháp</li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">3. Chia sẻ thông tin</h2>
                <Paragraph>
                  Chúng tôi có thể chia sẻ thông tin cá nhân của bạn với:
                </Paragraph>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>
                    <strong>Đối tác cung cấp dịch vụ:</strong> Hãng hàng không, khách sạn, công ty tour, và các nhà cung cấp dịch vụ khác để hoàn tất việc đặt chỗ của bạn.
                  </li>
                  <li>
                    <strong>Nhà cung cấp dịch vụ bên thứ ba:</strong> Công ty xử lý thanh toán, công ty phân tích dữ liệu, và các đơn vị khác giúp chúng tôi cung cấp dịch vụ.
                  </li>
                  <li>
                    <strong>Cơ quan chính phủ:</strong> Khi pháp luật yêu cầu hoặc để bảo vệ quyền, tài sản hoặc an toàn của chúng tôi hoặc người khác.
                  </li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">4. Bảo mật thông tin</h2>
                <Paragraph>
                  Chúng tôi thực hiện các biện pháp bảo mật thích hợp để bảo vệ thông tin cá nhân của bạn khỏi mất mát, truy cập, sử dụng, thay đổi hoặc tiết lộ trái phép. Tuy nhiên, không có phương thức truyền qua internet hoặc lưu trữ điện tử nào là an toàn 100%. Do đó, mặc dù chúng tôi nỗ lực bảo vệ thông tin cá nhân của bạn, chúng tôi không thể đảm bảo tính bảo mật tuyệt đối.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">5. Quyền của bạn</h2>
                <Paragraph>
                  Tùy thuộc vào luật pháp địa phương, bạn có thể có các quyền sau liên quan đến thông tin cá nhân của mình:
                </Paragraph>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Quyền truy cập vào thông tin cá nhân của bạn</li>
                  <li>Quyền yêu cầu sửa đổi hoặc cập nhật thông tin không chính xác</li>
                  <li>Quyền yêu cầu xóa thông tin trong một số trường hợp</li>
                  <li>Quyền hạn chế hoặc phản đối việc xử lý thông tin</li>
                  <li>Quyền di chuyển dữ liệu sang nhà cung cấp dịch vụ khác</li>
                  <li>Quyền rút lại sự đồng ý (khi việc xử lý dựa trên sự đồng ý)</li>
                </ul>
                <Paragraph className="mt-4">
                  Để thực hiện bất kỳ quyền nào trong số này, vui lòng liên hệ với chúng tôi theo thông tin dưới đây.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">6. Cookie và công nghệ tương tự</h2>
                <Paragraph>
                  Chúng tôi sử dụng cookie và các công nghệ tương tự để thu thập thông tin và cải thiện trải nghiệm của bạn trên trang web của chúng tôi. Bạn có thể quản lý cài đặt cookie thông qua trình duyệt web của mình.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">7. Thay đổi đối với Chính sách Quyền riêng tư</h2>
                <Paragraph>
                  Chúng tôi có thể cập nhật Chính sách Quyền riêng tư này theo thời gian để phản ánh các thay đổi trong thực tiễn xử lý thông tin của chúng tôi. Nếu chúng tôi thực hiện các thay đổi quan trọng, chúng tôi sẽ thông báo cho bạn bằng cách đăng thông báo nổi bật trên trang web của chúng tôi hoặc gửi email trực tiếp cho bạn.
                </Paragraph>
              </section>
              
              <section>
                <h2 className="text-xl font-bold mb-4">8. Liên hệ với chúng tôi</h2>
                <Paragraph>
                  Nếu bạn có bất kỳ câu hỏi nào về Chính sách Quyền riêng tư này hoặc cách chúng tôi xử lý thông tin cá nhân của bạn, vui lòng liên hệ với chúng tôi tại:
                </Paragraph>
                <address className="mt-2 not-italic">
                  <p>Vietnam Tickets</p>
                  <p>69 Võ Thị Sáu, Phường 6, Quận 3, TP. Hồ Chí Minh</p>
                  <p>Email: privacy@vietnam-tickets.com</p>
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

export default PrivacyPolicyPage;
