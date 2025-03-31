import { FaqContent } from '@/types/content';

export const faqData: FaqContent[] = [
  // Sample FAQ - Booking Process
  {
    id: 'faq-001',
    slug: ['cau-hoi-thuong-gap-dat-ve'],
    title: 'Câu hỏi thường gặp về quy trình đặt vé',
    description: 'Giải đáp các thắc mắc phổ biến về quy trình đặt vé máy bay, phòng khách sạn và tour du lịch tại Vietnam Tickets.',
    contentType: 'faq',
    category: 'Đặt vé & Thanh toán',
    faqs: [
      {
        question: 'Làm thế nào để đặt vé máy bay trên Vietnam Tickets?',
        answer: 'Bạn có thể đặt vé máy bay trên Vietnam Tickets bằng cách truy cập trang chủ, chọn mục "Vé máy bay", nhập thông tin chuyến bay (điểm đi, điểm đến, ngày đi, số lượng hành khách), rồi nhấn "Tìm kiếm". Sau đó, chọn chuyến bay phù hợp và làm theo hướng dẫn để hoàn tất việc đặt vé và thanh toán.'
      },
      {
        question: 'Vietnam Tickets chấp nhận những phương thức thanh toán nào?',
        answer: 'Vietnam Tickets chấp nhận nhiều phương thức thanh toán bao gồm: thẻ tín dụng/ghi nợ quốc tế (Visa, Mastercard, JCB), ví điện tử (MoMo, ZaloPay, VNPay), chuyển khoản ngân hàng và thanh toán tại văn phòng.'
      },
      {
        question: 'Tôi có thể hủy đặt vé hoặc thay đổi thông tin sau khi đã thanh toán không?',
        answer: 'Có, bạn có thể yêu cầu hủy đặt vé hoặc thay đổi thông tin sau khi đã thanh toán, tuy nhiên sẽ áp dụng các điều kiện và phí thay đổi/hủy vé theo quy định của hãng hàng không hoặc khách sạn. Vui lòng liên hệ với bộ phận Chăm sóc Khách hàng của chúng tôi để được hỗ trợ chi tiết.'
      },
      {
        question: 'Làm thế nào để tôi nhận được vé sau khi đặt?',
        answer: 'Sau khi hoàn tất quá trình đặt vé và thanh toán thành công, vé điện tử sẽ được gửi đến email mà bạn đã đăng ký. Ngoài ra, bạn cũng có thể xem và tải vé từ tài khoản Vietnam Tickets của mình trong mục "Đơn hàng của tôi".'
      },
      {
        question: 'Tôi có cần in vé điện tử ra không?',
        answer: 'Thông thường, bạn không cần phải in vé điện tử ra. Tại sân bay, bạn chỉ cần xuất trình hộ chiếu hoặc CMND/CCCD để làm thủ tục check-in. Tuy nhiên, một số quốc gia có thể yêu cầu bản in của vé khi làm thủ tục nhập cảnh, vì vậy chúng tôi khuyến nghị bạn nên kiểm tra yêu cầu cụ thể của quốc gia đích.'
      }
    ],
    createdAt: '2023-03-05',
    updatedAt: '2023-08-10',
    metadata: {
      keywords: ['FAQ', 'Đặt vé', 'Thanh toán', 'Hướng dẫn', 'Vietnam Tickets']
    }
  }
];
