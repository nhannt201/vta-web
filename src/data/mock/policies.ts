import { PolicyContent } from '@/types/content';

export const policyData: PolicyContent[] = [
  // Sample Policy - Privacy Policy
  {
    id: 'policy-001',
    slug: ['chinh-sach-quyen-rieng-tu'],
    title: 'Chính sách quyền riêng tư',
    description: 'Chính sách quyền riêng tư của Vietnam Tickets mô tả cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn.',
    contentType: 'policy',
    sections: [
      {
        title: 'Thông tin chúng tôi thu thập',
        content: 'Chúng tôi thu thập một số thông tin cá nhân như tên, địa chỉ email, số điện thoại, thông tin thanh toán khi bạn đăng ký tài khoản hoặc thực hiện giao dịch. Chúng tôi cũng có thể thu thập thông tin về thiết bị, IP và hoạt động trên trang web của chúng tôi.'
      },
      {
        title: 'Cách chúng tôi sử dụng thông tin',
        content: 'Chúng tôi sử dụng thông tin của bạn để xử lý đơn đặt vé, cung cấp dịch vụ khách hàng, gửi thông báo về các thay đổi hoặc sự cố, gửi thông tin về ưu đãi (nếu bạn đồng ý), và để cải thiện dịch vụ của chúng tôi.'
      },
      {
        title: 'Chia sẻ thông tin',
        content: 'Chúng tôi có thể chia sẻ thông tin của bạn với các đối tác cung cấp dịch vụ (hãng hàng không, khách sạn), nhà cung cấp dịch vụ bên thứ ba (công ty xử lý thanh toán), và với cơ quan chính phủ khi pháp luật yêu cầu.'
      },
      {
        title: 'Bảo mật thông tin',
        content: 'Chúng tôi áp dụng các biện pháp bảo mật để bảo vệ thông tin cá nhân của bạn. Tuy nhiên, không có phương thức truyền qua internet nào là an toàn 100%.'
      },
      {
        title: 'Quyền của bạn',
        content: 'Bạn có quyền truy cập, chỉnh sửa, xóa thông tin cá nhân và hạn chế việc xử lý thông tin. Bạn cũng có thể rút lại sự đồng ý và yêu cầu chuyển giao dữ liệu.'
      }
    ],
    effectiveDate: '2023-06-01',
    createdAt: '2023-06-01',
    updatedAt: '2023-06-01',
    metadata: {
      keywords: ['Chính sách quyền riêng tư', 'Bảo mật', 'Dữ liệu cá nhân', 'Vietnam Tickets']
    }
  }
];
