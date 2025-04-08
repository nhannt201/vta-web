import { NewsContentItem } from '@/types/content';

export const newsItems: NewsContentItem[] = [
  {
    id: 1,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',
    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
        <!-- Heading cho phần điều kiện nhập cảnh -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Điều Kiện Nhập Cảnh</h2>
        <p>Cụ thể, du khách chỉ cần đáp ứng một trong hai điều kiện sau:</p>
        <ul class="list-disc ml-5">
          <li>Có chứng nhận tiêm đủ liều vaccine COVID-19 được Việt Nam công nhận, với liều cuối cùng được tiêm ít nhất 14 ngày và không quá 12 tháng trước khi nhập cảnh.</li>
          <li>Có giấy chứng nhận đã khỏi bệnh COVID-19 hoặc các giấy tờ tương đương xác nhận đã khỏi bệnh do cơ quan có thẩm quyền tại quốc gia/vùng lãnh thổ điều trị cấp trong vòng 6 tháng trước khi nhập cảnh.</li>
        </ul>
      
        <hr class="my-6 border-gray-300"/>
      
        <!-- Heading cho phần video -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Video Giới Thiệu</h2>
        <div class="my-6">
          <video controls class="w-full rounded shadow-lg">
            <source src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">
            Trình duyệt của bạn không hỗ trợ video.
          </video>
        </div>
      
        <!-- Heading cho phần ảnh minh họa -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Ảnh Minh Họa</h2>
        <div class="my-6">
          <img src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg" alt="Ảnh minh họa" class="w-full rounded shadow-lg"/>
          <p class="text-center text-sm text-gray-500 mt-2">Hình ảnh minh họa du lịch tại Việt Nam</p>
        </div>
      
        <!-- Phần thống kê du khách -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Thống Kê Du Khách</h2>
        <div class="my-6 overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Thành phố</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Số lượng du khách</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Tỉ lệ tăng trưởng</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-4 py-2">Hà Nội</td>
                <td class="px-4 py-2">1,200,000</td>
                <td class="px-4 py-2">15%</td>
              </tr>
              <tr>
                <td class="px-4 py-2">Hồ Chí Minh</td>
                <td class="px-4 py-2">1,800,000</td>
                <td class="px-4 py-2">20%</td>
              </tr>
              <tr>
                <td class="px-4 py-2">Đà Nẵng</td>
                <td class="px-4 py-2">900,000</td>
                <td class="px-4 py-2">10%</td>
              </tr>
            </tbody>
          </table>
        </div>
      
        <!-- Phần trích dẫn -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Trích Dẫn</h2>
        <blockquote class="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-6">
          "Du lịch không chỉ giúp chúng ta khám phá thế giới bên ngoài mà còn giúp hiểu rõ hơn về chính bản thân mình."
          <cite class="block mt-2 text-right text-sm text-gray-500">- Tác giả không rõ</cite>
        </blockquote>
      
        <!-- Phần mở rộng bài viết -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Khám Phá Văn Hóa Và Ẩm Thực</h2>
        <p>Việt Nam không chỉ nổi tiếng với những danh lam thắng cảnh mà còn với nền ẩm thực phong phú. Mỗi vùng miền đều có những món ăn đặc trưng như phở, bún chả, bánh mì, và những món ăn đường phố hấp dẫn. Các tour du lịch kết hợp trải nghiệm ẩm thực đang ngày càng trở nên phổ biến, tạo nên sự giao thoa giữa truyền thống và hiện đại.</p>
      
        <h2 class="text-2xl font-semibold mt-6 mb-3">Hướng Dẫn Du Lịch Từng Bước</h2>
        <ol class="list-decimal ml-5">
          <li>Lên kế hoạch chi tiết và đặt vé máy bay sớm để có giá ưu đãi.</li>
          <li>Tìm hiểu văn hóa, phong tục địa phương để chuẩn bị tâm lý và hành trang du lịch.</li>
          <li>Lựa chọn điểm tham quan phù hợp, từ các danh lam thắng cảnh đến những quán ăn nổi tiếng.</li>
          <li>Sắp xếp lịch trình hợp lý, đảm bảo thời gian khám phá và nghỉ ngơi đầy đủ.</li>
        </ol>
      
        <h2 class="text-2xl font-semibold mt-6 mb-3">Những Lưu Ý Khi Du Lịch</h2>
        <p>Khi đến với Việt Nam, du khách cần lưu ý một số điều sau để có chuyến đi an toàn và thú vị:</p>
        <ul class="list-disc ml-5">
          <li>Luôn kiểm tra thông tin về thời tiết và tình hình giao thông địa phương.</li>
          <li>Mang theo các giấy tờ cần thiết như hộ chiếu, visa và bảo hiểm du lịch.</li>
          <li>Tôn trọng văn hóa, phong tục tập quán của địa phương.</li>
          <li>Luôn giữ gìn vệ sinh cá nhân và môi trường xung quanh.</li>
        </ul>
      
        <!-- Phần kết bài -->
        <h2 class="text-2xl font-semibold mt-6 mb-3">Kết Luận</h2>
        <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 12458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
    isHot: true,
  },
  {
    id: 2,
    slug: ['top-10-bai-bien-dep-nhat-viet-nam-2023'],
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 2023',
    excerpt:
      'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    content: `<p>Việt Nam với hơn 3.000 km bờ biển trải dài từ Bắc vào Nam sở hữu nhiều bãi biển tuyệt đẹp, nước trong xanh cùng cát trắng mịn. Dưới đây là 10 bãi biển đẹp nhất Việt Nam năm 2023 mà bạn không nên bỏ lỡ trong mùa hè này.</p>
    
    <h3>1. Bãi Sao - Phú Quốc</h3>
    <p>Được mệnh danh là một trong những bãi biển đẹp nhất Việt Nam, Bãi Sao ở phía đông nam đảo Phú Quốc thu hút du khách bởi bờ cát trắng mịn như kem, làn nước trong vắt màu ngọc bích và hàng dừa xanh ngắt bao quanh.</p>
    
    <h3>2. Bãi Dài - Cam Ranh, Khánh Hòa</h3>
    <p>Bãi Dài Cam Ranh sở hữu đường bờ biển dài hơn 15 km, nổi tiếng với vẻ đẹp hoang sơ, nước biển trong xanh và cát trắng mịn.</p>`,
    date: '01/06/2023',
    category: 'Du lịch',
    author: 'Trần Minh Đức',
    authorAvatar: 'https://i.pravatar.cc/100?img=2',
    authorPosition: 'Nhà phê bình du lịch',
    readTime: '6 phút đọc',
    viewCount: 2541,
    commentCount: 42,
    tags: ['bãi biển', 'Việt Nam', 'du lịch biển', 'mùa hè'],
    relatedNews: [1, 3, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 3,
    slug: ['huong-dan-dat-ve-may-bay-gia-re-mua-cao-diem'],
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm',
    excerpt:
      'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    content: `<p>Mùa cao điểm du lịch đồng nghĩa với giá vé máy bay tăng cao, nhưng vẫn có những bí quyết giúp bạn săn được vé giá tốt.</p>`,
    date: '10/05/2023',
    category: 'Hướng dẫn',
    author: 'Lê Thị Hương',
    authorAvatar: 'https://i.pravatar.cc/100?img=3',
    authorPosition: 'Chuyên gia du lịch',
    readTime: '5 phút đọc',
    viewCount: 9850,
    commentCount: 36,
    tags: ['vé máy bay', 'đặt vé', 'tiết kiệm', 'mùa cao điểm'],
    relatedNews: [1, 4, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
    isHot: true,
  },
  {
    id: 4,
    slug: ['cac-quoc-gia-mien-visa-cho-du-khach-viet-nam-2023'],
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 2023',
    excerpt:
      'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    content: `<p>Năm 2023 chứng kiến sự phục hồi mạnh mẽ của ngành du lịch toàn cầu sau đại dịch, và nhiều quốc gia đã nới lỏng chính sách thị thực để thu hút du khách quốc tế. Dưới đây là danh sách cập nhật các quốc gia và vùng lãnh thổ miễn visa cho người mang hộ chiếu Việt Nam trong năm 2023.</p>
    
    <h3>Các nước Đông Nam Á</h3>
    <ul>
      <li><strong>Campuchia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Indonesia:</strong> Miễn visa đến 30 ngày (không gia hạn).</li>
      <li><strong>Lào:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Malaysia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Philippines:</strong> Miễn visa đến 21 ngày.</li>
      <li><strong>Singapore:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Thái Lan:</strong> Miễn visa đến 30 ngày.</li>
    </ul>`,
    date: '03/04/2023',
    category: 'Cẩm nang',
    author: 'Phạm Quốc Việt',
    authorAvatar: 'https://i.pravatar.cc/100?img=4',
    authorPosition: 'Chuyên gia lữ hành quốc tế',
    readTime: '7 phút đọc',
    viewCount: 8450,
    commentCount: 65,
    tags: ['visa', 'du lịch quốc tế', 'miễn visa', 'hộ chiếu Việt Nam'],
    relatedNews: [1, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
    isHot: true,
  },
  {
    id: 5,
    slug: ['xu-huong-du-lich-ben-vung-dang-phat-trien-tai-viet-nam'],
    image: 'https://picsum.photos/800/400?random=34',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam',
    excerpt:
      'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    content: `<p>Trong những năm gần đây, xu hướng du lịch bền vững (sustainable tourism) đang ngày càng phát triển mạnh mẽ tại Việt Nam, đáp ứng nhu cầu của du khách có ý thức về môi trường và mong muốn đóng góp tích cực cho cộng đồng địa phương khi đi du lịch.</p>`,
    date: '22/07/2023',
    category: 'Xu hướng',
    author: 'Hoàng Thị Mai',
    authorAvatar: 'https://i.pravatar.cc/100?img=5',
    authorPosition: 'Nhà nghiên cứu du lịch bền vững',
    readTime: '5 phút đọc',
    viewCount: 8925, // Increased view count
    commentCount: 42,
    tags: [
      'du lịch bền vững',
      'du lịch xanh',
      'bảo vệ môi trường',
      'cộng đồng địa phương',
    ],
    relatedNews: [1, 2, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
    isHot: true, // Marked as hot
  },
  {
    id: 6,
    slug: ['xu-huong-du-lich-ben-vung-dang-phat-trien-tai-viet-nam6'],
    image: 'https://picsum.photos/800/400?random=35',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam6',
    excerpt:
      'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    content: `<p>Trong những năm gần đây, xu hướng du lịch bền vững (sustainable tourism) đang ngày càng phát triển mạnh mẽ tại Việt Nam, đáp ứng nhu cầu của du khách có ý thức về môi trường và mong muốn đóng góp tích cực cho cộng đồng địa phương khi đi du lịch.</p>
    
    <h3>Du lịch bền vững là gì?</h3>
    <p>Du lịch bền vững là hình thức du lịch có trách nhiệm, tôn trọng môi trường tự nhiên, văn hóa địa phương và đảm bảo lợi ích kinh tế cho cộng đồng sở tại. Mục tiêu của du lịch bền vững là tối thiểu hóa tác động tiêu cực đến môi trường và xã hội, đồng thời tối đa hóa lợi ích cho cộng đồng địa phương.</p>
    
    <h3>Các mô hình du lịch bền vững nổi bật tại Việt Nam</h3>
    <p>Tại các tỉnh như Lào Cai, Hà Giang, Cao Bằng, mô hình du lịch cộng đồng (homestay) đã và đang phát triển mạnh mẽ. Du khách lưu trú tại nhà của người dân địa phương, trải nghiệm cuộc sống hàng ngày, thưởng thức ẩm thực dân tộc và tham gia các hoạt động văn hóa truyền thống.</p>`,
    date: '22/07/2023',
    category: 'Xu hướng',
    author: 'Hoàng Thị Mai',
    authorAvatar: 'https://i.pravatar.cc/100?img=5',
    authorPosition: 'Nhà nghiên cứu du lịch bền vững',
    readTime: '5 phút đọc',
    viewCount: 2190,
    commentCount: 29,
    tags: [
      'du lịch bền vững',
      'du lịch xanh',
      'bảo vệ môi trường',
      'cộng đồng địa phương',
    ],
    relatedNews: [1, 2, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 7,
    slug: ['xu-huong-du-lich-ben-vung-dang-phat-trien-tai-viet-7'],
    image: 'https://picsum.photos/800/400?random=35',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam7',
    excerpt:
      'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    content: `<p>Trong những năm gần đây, xu hướng du lịch bền vững (sustainable tourism) đang ngày càng phát triển mạnh mẽ tại Việt Nam, đáp ứng nhu cầu của du khách có ý thức về môi trường và mong muốn đóng góp tích cực cho cộng đồng địa phương khi đi du lịch.</p>
    
    <h3>Du lịch bền vững là gì?</h3>
    <p>Du lịch bền vững là hình thức du lịch có trách nhiệm, tôn trọng môi trường tự nhiên, văn hóa địa phương và đảm bảo lợi ích kinh tế cho cộng đồng sở tại. Mục tiêu của du lịch bền vững là tối thiểu hóa tác động tiêu cực đến môi trường và xã hội, đồng thời tối đa hóa lợi ích cho cộng đồng địa phương.</p>
    
    <h3>Các mô hình du lịch bền vững nổi bật tại Việt Nam</h3>
    <p>Tại các tỉnh như Lào Cai, Hà Giang, Cao Bằng, mô hình du lịch cộng đồng (homestay) đã và đang phát triển mạnh mẽ. Du khách lưu trú tại nhà của người dân địa phương, trải nghiệm cuộc sống hàng ngày, thưởng thức ẩm thực dân tộc và tham gia các hoạt động văn hóa truyền thống.</p>`,
    date: '22/07/2023',
    category: 'Xu hướng',
    author: 'Hoàng Thị Mai',
    authorAvatar: 'https://i.pravatar.cc/100?img=5',
    authorPosition: 'Nhà nghiên cứu du lịch bền vững',
    readTime: '5 phút đọc',
    viewCount: 2190,
    commentCount: 29,
    tags: [
      'du lịch bền vững',
      'du lịch xanh',
      'bảo vệ môi trường',
      'cộng đồng địa phương',
    ],
    relatedNews: [1, 2, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 8,
    slug: ['xu-huong-du-lich-ben-vung-dang-phat-trien-tai-viet-8'],
    image: 'https://picsum.photos/800/400?random=35',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam8',
    excerpt:
      'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    content: `<p>Trong những năm gần đây, xu hướng du lịch bền vững (sustainable tourism) đang ngày càng phát triển mạnh mẽ tại Việt Nam, đáp ứng nhu cầu của du khách có ý thức về môi trường và mong muốn đóng góp tích cực cho cộng đồng địa phương khi đi du lịch.</p>
    
    <h3>Du lịch bền vững là gì?</h3>
    <p>Du lịch bền vững là hình thức du lịch có trách nhiệm, tôn trọng môi trường tự nhiên, văn hóa địa phương và đảm bảo lợi ích kinh tế cho cộng đồng sở tại. Mục tiêu của du lịch bền vững là tối thiểu hóa tác động tiêu cực đến môi trường và xã hội, đồng thời tối đa hóa lợi ích cho cộng đồng địa phương.</p>
    
    <h3>Các mô hình du lịch bền vững nổi bật tại Việt Nam</h3>
    <p>Tại các tỉnh như Lào Cai, Hà Giang, Cao Bằng, mô hình du lịch cộng đồng (homestay) đã và đang phát triển mạnh mẽ. Du khách lưu trú tại nhà của người dân địa phương, trải nghiệm cuộc sống hàng ngày, thưởng thức ẩm thực dân tộc và tham gia các hoạt động văn hóa truyền thống.</p>`,
    date: '22/07/2023',
    category: 'Xu hướng',
    author: 'Hoàng Thị Mai',
    authorAvatar: 'https://i.pravatar.cc/100?img=5',
    authorPosition: 'Nhà nghiên cứu du lịch bền vững',
    readTime: '5 phút đọc',
    viewCount: 2190,
    commentCount: 29,
    tags: [
      'du lịch bền vững',
      'du lịch xanh',
      'bảo vệ môi trường',
      'cộng đồng địa phương',
    ],
    relatedNews: [1, 2, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 9,
    slug: ['xu-huong-du-lich-ben-vung-dang-phat-trien-tai-viet-9'],
    image: 'https://picsum.photos/800/400?random=35',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam9',
    excerpt:
      'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    content: `<p>Trong những năm gần đây, xu hướng du lịch bền vững (sustainable tourism) đang ngày càng phát triển mạnh mẽ tại Việt Nam, đáp ứng nhu cầu của du khách có ý thức về môi trường và mong muốn đóng góp tích cực cho cộng đồng địa phương khi đi du lịch.</p>
    
    <h3>Du lịch bền vững là gì?</h3>
    <p>Du lịch bền vững là hình thức du lịch có trách nhiệm, tôn trọng môi trường tự nhiên, văn hóa địa phương và đảm bảo lợi ích kinh tế cho cộng đồng sở tại. Mục tiêu của du lịch bền vững là tối thiểu hóa tác động tiêu cực đến môi trường và xã hội, đồng thời tối đa hóa lợi ích cho cộng đồng địa phương.</p>
    
    <h3>Các mô hình du lịch bền vững nổi bật tại Việt Nam</h3>
    <p>Tại các tỉnh như Lào Cai, Hà Giang, Cao Bằng, mô hình du lịch cộng đồng (homestay) đã và đang phát triển mạnh mẽ. Du khách lưu trú tại nhà của người dân địa phương, trải nghiệm cuộc sống hàng ngày, thưởng thức ẩm thực dân tộc và tham gia các hoạt động văn hóa truyền thống.</p>`,
    date: '22/07/2023',
    category: 'Xu hướng',
    author: 'Hoàng Thị Mai',
    authorAvatar: 'https://i.pravatar.cc/100?img=5',
    authorPosition: 'Nhà nghiên cứu du lịch bền vững',
    readTime: '5 phút đọc',
    viewCount: 2190,
    commentCount: 29,
    tags: [
      'du lịch bền vững',
      'du lịch xanh',
      'bảo vệ môi trường',
      'cộng đồng địa phương',
    ],
    relatedNews: [1, 2, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 10,
    slug: ['xu-huong-du-lich-ben-vung-dang-phat-trien-tai-viet-10'],
    image: 'https://picsum.photos/800/400?random=35',
    title: 'Xu hướng du lịch bền vững đang phát triển tại Việt Nam10',
    excerpt:
      'Du lịch xanh và bền vững đang trở thành xu hướng lớn, thu hút nhiều du khách có ý thức về môi trường.',
    content: `<p>Trong những năm gần đây, xu hướng du lịch bền vững (sustainable tourism) đang ngày càng phát triển mạnh mẽ tại Việt Nam, đáp ứng nhu cầu của du khách có ý thức về môi trường và mong muốn đóng góp tích cực cho cộng đồng địa phương khi đi du lịch.</p>
    
    <h3>Du lịch bền vững là gì?</h3>
    <p>Du lịch bền vững là hình thức du lịch có trách nhiệm, tôn trọng môi trường tự nhiên, văn hóa địa phương và đảm bảo lợi ích kinh tế cho cộng đồng sở tại. Mục tiêu của du lịch bền vững là tối thiểu hóa tác động tiêu cực đến môi trường và xã hội, đồng thời tối đa hóa lợi ích cho cộng đồng địa phương.</p>
    
    <h3>Các mô hình du lịch bền vững nổi bật tại Việt Nam</h3>
    <p>Tại các tỉnh như Lào Cai, Hà Giang, Cao Bằng, mô hình du lịch cộng đồng (homestay) đã và đang phát triển mạnh mẽ. Du khách lưu trú tại nhà của người dân địa phương, trải nghiệm cuộc sống hàng ngày, thưởng thức ẩm thực dân tộc và tham gia các hoạt động văn hóa truyền thống.</p>`,
    date: '22/07/2023',
    category: 'Xu hướng',
    author: 'Hoàng Thị Mai',
    authorAvatar: 'https://i.pravatar.cc/100?img=5',
    authorPosition: 'Nhà nghiên cứu du lịch bền vững',
    readTime: '5 phút đọc',
    viewCount: 2190,
    commentCount: 29,
    tags: [
      'du lịch bền vững',
      'du lịch xanh',
      'bảo vệ môi trường',
      'cộng đồng địa phương',
    ],
    relatedNews: [1, 2, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 11,
    slug: ['cac-quoc-gia-mien-visa-cho-du-khach-viet-nam-11'],
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 11',
    excerpt:
      'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    content: `<p>Năm 2023 chứng kiến sự phục hồi mạnh mẽ của ngành du lịch toàn cầu sau đại dịch, và nhiều quốc gia đã nới lỏng chính sách thị thực để thu hút du khách quốc tế. Dưới đây là danh sách cập nhật các quốc gia và vùng lãnh thổ miễn visa cho người mang hộ chiếu Việt Nam trong năm 2023.</p>
    
    <h3>Các nước Đông Nam Á</h3>
    <ul>
      <li><strong>Campuchia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Indonesia:</strong> Miễn visa đến 30 ngày (không gia hạn).</li>
      <li><strong>Lào:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Malaysia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Philippines:</strong> Miễn visa đến 21 ngày.</li>
      <li><strong>Singapore:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Thái Lan:</strong> Miễn visa đến 30 ngày.</li>
    </ul>`,
    date: '03/04/2023',
    category: 'Cẩm nang',
    author: 'Phạm Quốc Việt',
    authorAvatar: 'https://i.pravatar.cc/100?img=4',
    authorPosition: 'Chuyên gia lữ hành quốc tế',
    readTime: '7 phút đọc',
    viewCount: 4820,
    commentCount: 65,
    tags: ['visa', 'du lịch quốc tế', 'miễn visa', 'hộ chiếu Việt Nam'],
    relatedNews: [1, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'hotel',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 12,
    slug: ['cac-quoc-gia-mien-visa-cho-du-khach-viet-nam-12'],
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 12',
    excerpt:
      'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    content: `<p>Năm 2023 chứng kiến sự phục hồi mạnh mẽ của ngành du lịch toàn cầu sau đại dịch, và nhiều quốc gia đã nới lỏng chính sách thị thực để thu hút du khách quốc tế. Dưới đây là danh sách cập nhật các quốc gia và vùng lãnh thổ miễn visa cho người mang hộ chiếu Việt Nam trong năm 2023.</p>
    
    <h3>Các nước Đông Nam Á</h3>
    <ul>
      <li><strong>Campuchia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Indonesia:</strong> Miễn visa đến 30 ngày (không gia hạn).</li>
      <li><strong>Lào:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Malaysia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Philippines:</strong> Miễn visa đến 21 ngày.</li>
      <li><strong>Singapore:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Thái Lan:</strong> Miễn visa đến 30 ngày.</li>
    </ul>`,
    date: '03/04/2023',
    category: 'Cẩm nang',
    author: 'Phạm Quốc Việt',
    authorAvatar: 'https://i.pravatar.cc/100?img=4',
    authorPosition: 'Chuyên gia lữ hành quốc tế',
    readTime: '7 phút đọc',
    viewCount: 4820,
    commentCount: 65,
    tags: ['visa', 'du lịch quốc tế', 'miễn visa', 'hộ chiếu Việt Nam'],
    relatedNews: [1, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'hotel',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 13,
    slug: ['cac-quoc-gia-mien-visa-cho-du-khach-viet-nam-13'],
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 13',
    excerpt:
      'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    content: `<p>Năm 2023 chứng kiến sự phục hồi mạnh mẽ của ngành du lịch toàn cầu sau đại dịch, và nhiều quốc gia đã nới lỏng chính sách thị thực để thu hút du khách quốc tế. Dưới đây là danh sách cập nhật các quốc gia và vùng lãnh thổ miễn visa cho người mang hộ chiếu Việt Nam trong năm 2023.</p>
    
    <h3>Các nước Đông Nam Á</h3>
    <ul>
      <li><strong>Campuchia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Indonesia:</strong> Miễn visa đến 30 ngày (không gia hạn).</li>
      <li><strong>Lào:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Malaysia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Philippines:</strong> Miễn visa đến 21 ngày.</li>
      <li><strong>Singapore:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Thái Lan:</strong> Miễn visa đến 30 ngày.</li>
    </ul>`,
    date: '03/04/2023',
    category: 'Cẩm nang',
    author: 'Phạm Quốc Việt',
    authorAvatar: 'https://i.pravatar.cc/100?img=4',
    authorPosition: 'Chuyên gia lữ hành quốc tế',
    readTime: '7 phút đọc',
    viewCount: 4820,
    commentCount: 65,
    tags: ['visa', 'du lịch quốc tế', 'miễn visa', 'hộ chiếu Việt Nam'],
    relatedNews: [1, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'hotel',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 14,
    slug: ['cac-quoc-gia-mien-visa-cho-du-khach-viet-nam-14'],
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 14',
    excerpt:
      'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    content: `<p>Năm 2023 chứng kiến sự phục hồi mạnh mẽ của ngành du lịch toàn cầu sau đại dịch, và nhiều quốc gia đã nới lỏng chính sách thị thực để thu hút du khách quốc tế. Dưới đây là danh sách cập nhật các quốc gia và vùng lãnh thổ miễn visa cho người mang hộ chiếu Việt Nam trong năm 2023.</p>
    
    <h3>Các nước Đông Nam Á</h3>  
    <ul>
      <li><strong>Campuchia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Indonesia:</strong> Miễn visa đến 30 ngày (không gia hạn).</li>
      <li><strong>Lào:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Malaysia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Philippines:</strong> Miễn visa đến 21 ngày.</li>
      <li><strong>Singapore:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Thái Lan:</strong> Miễn visa đến 30 ngày.</li>
    </ul>`,
    date: '03/04/2023',
    category: 'Cẩm nang',
    author: 'Phạm Quốc Việt',
    authorAvatar: 'https://i.pravatar.cc/100?img=4',
    authorPosition: 'Chuyên gia lữ hành quốc tế',
    readTime: '7 phút đọc',
    viewCount: 4820,
    commentCount: 65,
    tags: ['visa', 'du lịch quốc tế', 'miễn visa', 'hộ chiếu Việt Nam'],
    relatedNews: [1, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'hotel',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 15,
    slug: ['cac-quoc-gia-mien-visa-cho-du-khach-viet-nam-15'],
    image: 'https://picsum.photos/800/400?random=33',
    title: 'Các quốc gia miễn visa cho du khách Việt Nam 15',
    excerpt:
      'Cập nhật danh sách các quốc gia miễn visa và thủ tục đơn giản cho hộ chiếu Việt Nam trong năm 2023.',
    content: `<p>Năm 2023 chứng kiến sự phục hồi mạnh mẽ của ngành du lịch toàn cầu sau đại dịch, và nhiều quốc gia đã nới lỏng chính sách thị thực để thu hút du khách quốc tế. Dưới đây là danh sách cập nhật các quốc gia và vùng lãnh thổ miễn visa cho người mang hộ chiếu Việt Nam trong năm 2023.</p>
    
    <h3>Các nước Đông Nam Á</h3>
    <ul>
      <li><strong>Campuchia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Indonesia:</strong> Miễn visa đến 30 ngày (không gia hạn).</li>
      <li><strong>Lào:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Malaysia:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Philippines:</strong> Miễn visa đến 21 ngày.</li>
      <li><strong>Singapore:</strong> Miễn visa đến 30 ngày.</li>
      <li><strong>Thái Lan:</strong> Miễn visa đến 30 ngày.</li>
    </ul>`,
    date: '03/04/2023',
    category: 'Cẩm nang',
    author: 'Phạm Quốc Việt',
    authorAvatar: 'https://i.pravatar.cc/100?img=4',
    authorPosition: 'Chuyên gia lữ hành quốc tế',
    readTime: '7 phút đọc',
    viewCount: 4820,
    commentCount: 65,
    tags: ['visa', 'du lịch quốc tế', 'miễn visa', 'hộ chiếu Việt Nam'],
    relatedNews: [1, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'hotel',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 16,
    slug: ['huong-dan-dat-ve-may-bay-gia-re-mua-cao-diem16'],
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm16',
    excerpt:
      'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    content: `<p>Mùa cao điểm du lịch là thời điểm giá vé máy bay thường tăng cao do nhu cầu đi lại gia tăng. Tuy nhiên, với những mẹo dưới đây, bạn vẫn có thể săn được vé máy bay giá rẻ để tiết kiệm chi phí cho chuyến đi của mình.</p>
    
    <h3>1. Đặt vé sớm</h3>
    <p>Một trong những bí quyết quan trọng nhất để có được vé máy bay giá rẻ trong mùa cao điểm là đặt vé càng sớm càng tốt. Các chuyên gia du lịch khuyên bạn nên đặt vé trước ít nhất 2-3 tháng để có được mức giá tốt nhất.</p>
    
    <h3>2. Sử dụng các công cụ so sánh giá</h3>
    <p>Các trang web so sánh giá vé máy bay như Skyscanner, Google Flights hay Kayak sẽ giúp bạn tìm được mức giá tốt nhất từ nhiều hãng hàng không khác nhau.</p>`,
    date: '10/05/2023',
    category: 'Hướng dẫn',
    author: 'Lê Thị Hương',
    authorAvatar: 'https://i.pravatar.cc/100?img=3',
    authorPosition: 'Chuyên gia du lịch',
    readTime: '5 phút đọc',
    viewCount: 3250,
    commentCount: 36,
    tags: ['vé máy bay', 'đặt vé', 'tiết kiệm', 'mùa cao điểm'],
    relatedNews: [1, 4, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 17,
    slug: ['huong-dan-dat-ve-may-bay-gia-re-mua-cao-diem17'],
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm17',
    excerpt:
      'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    content: `<p>Mùa cao điểm du lịch là thời điểm giá vé máy bay thường tăng cao do nhu cầu đi lại gia tăng. Tuy nhiên, với những mẹo dưới đây, bạn vẫn có thể săn được vé máy bay giá rẻ để tiết kiệm chi phí cho chuyến đi của mình.</p>
    
    <h3>1. Đặt vé sớm</h3>
    <p>Một trong những bí quyết quan trọng nhất để có được vé máy bay giá rẻ trong mùa cao điểm là đặt vé càng sớm càng tốt. Các chuyên gia du lịch khuyên bạn nên đặt vé trước ít nhất 2-3 tháng để có được mức giá tốt nhất.</p>
    
    <h3>2. Sử dụng các công cụ so sánh giá</h3>
    <p>Các trang web so sánh giá vé máy bay như Skyscanner, Google Flights hay Kayak sẽ giúp bạn tìm được mức giá tốt nhất từ nhiều hãng hàng không khác nhau.</p>`,
    date: '10/05/2023',
    category: 'Hướng dẫn',
    author: 'Lê Thị Hương',
    authorAvatar: 'https://i.pravatar.cc/100?img=3',
    authorPosition: 'Chuyên gia du lịch',
    readTime: '5 phút đọc',
    viewCount: 3250,
    commentCount: 36,
    tags: ['vé máy bay', 'đặt vé', 'tiết kiệm', 'mùa cao điểm'],
    relatedNews: [1, 4, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 18,
    slug: ['huong-dan-dat-ve-may-bay-gia-re-mua-cao-diem18'],
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm18',
    excerpt:
      'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    content: `<p>Mùa cao điểm du lịch là thời điểm giá vé máy bay thường tăng cao do nhu cầu đi lại gia tăng. Tuy nhiên, với những mẹo dưới đây, bạn vẫn có thể săn được vé máy bay giá rẻ để tiết kiệm chi phí cho chuyến đi của mình.</p>
    
    <h3>1. Đặt vé sớm</h3>
    <p>Một trong những bí quyết quan trọng nhất để có được vé máy bay giá rẻ trong mùa cao điểm là đặt vé càng sớm càng tốt. Các chuyên gia du lịch khuyên bạn nên đặt vé trước ít nhất 2-3 tháng để có được mức giá tốt nhất.</p>
    
    <h3>2. Sử dụng các công cụ so sánh giá</h3>
    <p>Các trang web so sánh giá vé máy bay như Skyscanner, Google Flights hay Kayak sẽ giúp bạn tìm được mức giá tốt nhất từ nhiều hãng hàng không khác nhau.</p>`,
    date: '10/05/2023',
    category: 'Hướng dẫn',
    author: 'Lê Thị Hương',
    authorAvatar: 'https://i.pravatar.cc/100?img=3',
    authorPosition: 'Chuyên gia du lịch',
    readTime: '5 phút đọc',
    viewCount: 3250,
    commentCount: 36,
    tags: ['vé máy bay', 'đặt vé', 'tiết kiệm', 'mùa cao điểm'],
    relatedNews: [1, 4, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 19,
    slug: ['huong-dan-dat-ve-may-bay-gia-re-mua-cao-diem19'],
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm19',
    excerpt:
      'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    content: `<p>Mùa cao điểm du lịch là thời điểm giá vé máy bay thường tăng cao do nhu cầu đi lại gia tăng. Tuy nhiên, với những mẹo dưới đây, bạn vẫn có thể săn được vé máy bay giá rẻ để tiết kiệm chi phí cho chuyến đi của mình.</p>
    
    <h3>1. Đặt vé sớm</h3>
    <p>Một trong những bí quyết quan trọng nhất để có được vé máy bay giá rẻ trong mùa cao điểm là đặt vé càng sớm càng tốt. Các chuyên gia du lịch khuyên bạn nên đặt vé trước ít nhất 2-3 tháng để có được mức giá tốt nhất.</p>
    
    <h3>2. Sử dụng các công cụ so sánh giá</h3>
    <p>Các trang web so sánh giá vé máy bay như Skyscanner, Google Flights hay Kayak sẽ giúp bạn tìm được mức giá tốt nhất từ nhiều hãng hàng không khác nhau.</p>`,
    date: '10/05/2023',
    category: 'Hướng dẫn',
    author: 'Lê Thị Hương',
    authorAvatar: 'https://i.pravatar.cc/100?img=3',
    authorPosition: 'Chuyên gia du lịch',
    readTime: '5 phút đọc',
    viewCount: 3250,
    commentCount: 36,
    tags: ['vé máy bay', 'đặt vé', 'tiết kiệm', 'mùa cao điểm'],
    relatedNews: [1, 4, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 20,
    slug: ['huong-dan-dat-ve-may-bay-gia-re-mua-cao-diem20'],
    image: 'https://picsum.photos/800/400?random=32',
    title: 'Hướng dẫn đặt vé máy bay giá rẻ mùa cao điểm20',
    excerpt:
      'Những bí quyết để săn vé máy bay giá rẻ trong mùa du lịch cao điểm từ các chuyên gia du lịch hàng đầu.',
    content: `<p>Mùa cao điểm du lịch là thời điểm giá vé máy bay thường tăng cao do nhu cầu đi lại gia tăng. Tuy nhiên, với những mẹo dưới đây, bạn vẫn có thể săn được vé máy bay giá rẻ để tiết kiệm chi phí cho chuyến đi của mình.</p>
    
    <h3>1. Đặt vé sớm</h3>
    <p>Một trong những bí quyết quan trọng nhất để có được vé máy bay giá rẻ trong mùa cao điểm là đặt vé càng sớm càng tốt. Các chuyên gia du lịch khuyên bạn nên đặt vé trước ít nhất 2-3 tháng để có được mức giá tốt nhất.</p>
    
    <h3>2. Sử dụng các công cụ so sánh giá</h3>
    <p>Các trang web so sánh giá vé máy bay như Skyscanner, Google Flights hay Kayak sẽ giúp bạn tìm được mức giá tốt nhất từ nhiều hãng hàng không khác nhau.</p>`,
    date: '10/05/2023',
    category: 'Hướng dẫn',
    author: 'Lê Thị Hương',
    authorAvatar: 'https://i.pravatar.cc/100?img=3',
    authorPosition: 'Chuyên gia du lịch',
    readTime: '5 phút đọc',
    viewCount: 3250,
    commentCount: 36,
    tags: ['vé máy bay', 'đặt vé', 'tiết kiệm', 'mùa cao điểm'],
    relatedNews: [1, 4, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 21,
    slug: ['top-10-bai-bien-dep-nhat-viet-nam-21'],
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 21',
    excerpt:
      'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    content: `<p>Việt Nam với hơn 3.000 km bờ biển trải dài từ Bắc vào Nam sở hữu nhiều bãi biển tuyệt đẹp, nước trong xanh cùng cát trắng mịn. Dưới đây là 10 bãi biển đẹp nhất Việt Nam năm 2023 mà bạn không nên bỏ lỡ trong mùa hè này.</p>
    
    <h3>1. Bãi Sao - Phú Quốc</h3>
    <p>Được mệnh danh là một trong những bãi biển đẹp nhất Việt Nam, Bãi Sao ở phía đông nam đảo Phú Quốc thu hút du khách bởi bờ cát trắng mịn như kem, làn nước trong vắt màu ngọc bích và hàng dừa xanh ngắt bao quanh.</p>
    
    <h3>2. Bãi Dài - Cam Ranh, Khánh Hòa</h3>
    <p>Bãi Dài Cam Ranh sở hữu đường bờ biển dài hơn 15 km, nổi tiếng với vẻ đẹp hoang sơ, nước biển trong xanh và cát trắng mịn.</p>`,
    date: '01/06/2023',
    category: 'Du lịch',
    author: 'Trần Minh Đức',
    authorAvatar: 'https://i.pravatar.cc/100?img=2',
    authorPosition: 'Nhà phê bình du lịch',
    readTime: '6 phút đọc',
    viewCount: 2541,
    commentCount: 42,
    tags: ['bãi biển', 'Việt Nam', 'du lịch biển', 'mùa hè'],
    relatedNews: [1, 3, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 22,
    slug: ['top-10-bai-bien-dep-nhat-viet-nam-22'],
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 22',
    excerpt:
      'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    content: `<p>Việt Nam với hơn 3.000 km bờ biển trải dài từ Bắc vào Nam sở hữu nhiều bãi biển tuyệt đẹp, nước trong xanh cùng cát trắng mịn. Dưới đây là 10 bãi biển đẹp nhất Việt Nam năm 2023 mà bạn không nên bỏ lỡ trong mùa hè này.</p>
    
    <h3>1. Bãi Sao - Phú Quốc</h3>
    <p>Được mệnh danh là một trong những bãi biển đẹp nhất Việt Nam, Bãi Sao ở phía đông nam đảo Phú Quốc thu hút du khách bởi bờ cát trắng mịn như kem, làn nước trong vắt màu ngọc bích và hàng dừa xanh ngắt bao quanh.</p>
    
    <h3>2. Bãi Dài - Cam Ranh, Khánh Hòa</h3>
    <p>Bãi Dài Cam Ranh sở hữu đường bờ biển dài hơn 15 km, nổi tiếng với vẻ đẹp hoang sơ, nước biển trong xanh và cát trắng mịn.</p>`,
    date: '01/06/2023',
    category: 'Du lịch',
    author: 'Trần Minh Đức',
    authorAvatar: 'https://i.pravatar.cc/100?img=2',
    authorPosition: 'Nhà phê bình du lịch',
    readTime: '6 phút đọc',
    viewCount: 2541,
    commentCount: 42,
    tags: ['bãi biển', 'Việt Nam', 'du lịch biển', 'mùa hè'],
    relatedNews: [1, 3, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 23,
    slug: ['top-10-bai-bien-dep-nhat-viet-nam-23'],
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 23',
    excerpt:
      'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    content: `<p>Việt Nam với hơn 3.000 km bờ biển trải dài từ Bắc vào Nam sở hữu nhiều bãi biển tuyệt đẹp, nước trong xanh cùng cát trắng mịn. Dưới đây là 10 bãi biển đẹp nhất Việt Nam năm 2023 mà bạn không nên bỏ lỡ trong mùa hè này.</p>
    
    <h3>1. Bãi Sao - Phú Quốc</h3>
    <p>Được mệnh danh là một trong những bãi biển đẹp nhất Việt Nam, Bãi Sao ở phía đông nam đảo Phú Quốc thu hút du khách bởi bờ cát trắng mịn như kem, làn nước trong vắt màu ngọc bích và hàng dừa xanh ngắt bao quanh.</p>
    
    <h3>2. Bãi Dài - Cam Ranh, Khánh Hòa</h3>
    <p>Bãi Dài Cam Ranh sở hữu đường bờ biển dài hơn 15 km, nổi tiếng với vẻ đẹp hoang sơ, nước biển trong xanh và cát trắng mịn.</p>`,
    date: '01/06/2023',
    category: 'Du lịch',
    author: 'Trần Minh Đức',
    authorAvatar: 'https://i.pravatar.cc/100?img=2',
    authorPosition: 'Nhà phê bình du lịch',
    readTime: '6 phút đọc',
    viewCount: 2541,
    commentCount: 42,
    tags: ['bãi biển', 'Việt Nam', 'du lịch biển', 'mùa hè'],
    relatedNews: [1, 3, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 24,
    slug: ['top-10-bai-bien-dep-nhat-viet-nam-24'],
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 24',
    excerpt:
      'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    content: `<p>Việt Nam với hơn 3.000 km bờ biển trải dài từ Bắc vào Nam sở hữu nhiều bãi biển tuyệt đẹp, nước trong xanh cùng cát trắng mịn. Dưới đây là 10 bãi biển đẹp nhất Việt Nam năm 2023 mà bạn không nên bỏ lỡ trong mùa hè này.</p>
    
    <h3>1. Bãi Sao - Phú Quốc</h3>
    <p>Được mệnh danh là một trong những bãi biển đẹp nhất Việt Nam, Bãi Sao ở phía đông nam đảo Phú Quốc thu hút du khách bởi bờ cát trắng mịn như kem, làn nước trong vắt màu ngọc bích và hàng dừa xanh ngắt bao quanh.</p>
    
    <h3>2. Bãi Dài - Cam Ranh, Khánh Hòa</h3>
    <p>Bãi Dài Cam Ranh sở hữu đường bờ biển dài hơn 15 km, nổi tiếng với vẻ đẹp hoang sơ, nước biển trong xanh và cát trắng mịn.</p>`,
    date: '01/06/2023',
    category: 'Du lịch',
    author: 'Trần Minh Đức',
    authorAvatar: 'https://i.pravatar.cc/100?img=2',
    authorPosition: 'Nhà phê bình du lịch',
    readTime: '6 phút đọc',
    viewCount: 2541,
    commentCount: 42,
    tags: ['bãi biển', 'Việt Nam', 'du lịch biển', 'mùa hè'],
    relatedNews: [1, 3, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 25,
    slug: ['top-10-bai-bien-dep-nhat-viet-nam-25'],
    image: 'https://picsum.photos/800/400?random=31',
    title: 'Top 10 bãi biển đẹp nhất Việt Nam 25',
    excerpt:
      'Mùa hè này, hãy cùng VietName Tickets khám phá những bãi biển tuyệt vời nhất Việt Nam, từ Vân Đồn tới Phú Quốc.',
    content: `<p>Việt Nam với hơn 3.000 km bờ biển trải dài từ Bắc vào Nam sở hữu nhiều bãi biển tuyệt đẹp, nước trong xanh cùng cát trắng mịn. Dưới đây là 10 bãi biển đẹp nhất Việt Nam năm 2023 mà bạn không nên bỏ lỡ trong mùa hè này.</p>
    
    <h3>1. Bãi Sao - Phú Quốc</h3>
    <p>Được mệnh danh là một trong những bãi biển đẹp nhất Việt Nam, Bãi Sao ở phía đông nam đảo Phú Quốc thu hút du khách bởi bờ cát trắng mịn như kem, làn nước trong vắt màu ngọc bích và hàng dừa xanh ngắt bao quanh.</p>
    
    <h3>2. Bãi Dài - Cam Ranh, Khánh Hòa</h3>
    <p>Bãi Dài Cam Ranh sở hữu đường bờ biển dài hơn 15 km, nổi tiếng với vẻ đẹp hoang sơ, nước biển trong xanh và cát trắng mịn.</p>`,
    date: '01/06/2023',
    category: 'Du lịch',
    author: 'Trần Minh Đức',
    authorAvatar: 'https://i.pravatar.cc/100?img=2',
    authorPosition: 'Nhà phê bình du lịch',
    readTime: '6 phút đọc',
    viewCount: 2541,
    commentCount: 42,
    tags: ['bãi biển', 'Việt Nam', 'du lịch biển', 'mùa hè'],
    relatedNews: [1, 3, 4],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 26,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te26'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế26',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',

    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
       <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 1458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 27,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te27'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế27',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',

    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
       <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 1458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 28,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te28'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế28',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',

    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
       <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 1458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 29,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te29'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế29',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',

    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
       <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 1458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 30,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te30'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế30',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',

    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
       <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 1458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 31,
    slug: ['viet-nam-mo-cua-don-khach-du-lich-quoc-te31'],
    image: 'https://picsum.photos/800/400?random=30',
    title: 'Việt Nam mở cửa đón khách du lịch quốc tế31',
    excerpt:
      'Từ ngày 15/3, Việt Nam chính thức mở cửa đón khách du lịch quốc tế, không yêu cầu cách ly với những người đáp ứng điều kiện.',

    content: `<div class="prose max-w-none">
        <!-- Tiêu đề chính -->
        <h2 class="text-3xl font-bold mb-4">Mở Cửa Du Lịch Quốc Tế Tại Việt Nam</h2>
      
        <!-- Nội dung mở bài -->
        <p>Từ ngày 15/3/2023, Việt Nam chính thức mở cửa hoàn toàn cho du lịch quốc tế sau hơn 2 năm áp dụng các biện pháp hạn chế đi lại do đại dịch COVID-19. Theo quyết định mới nhất của Chính phủ Việt Nam, du khách quốc tế đến Việt Nam sẽ không phải cách ly nếu đáp ứng các điều kiện về tiêm chủng và xét nghiệm.</p>
      
       <p>Việc mở cửa du lịch quốc tế tại Việt Nam không chỉ là cơ hội để du khách trải nghiệm những điều mới mẻ mà còn thúc đẩy sự phát triển của nền kinh tế và giao lưu văn hóa giữa các quốc gia. Với sự chuẩn bị kỹ càng và tinh thần khám phá, mỗi chuyến đi đến Việt Nam hứa hẹn sẽ mang lại những trải nghiệm đáng nhớ.</p>
      </div>`,
    date: '15/03/2023',
    category: 'Tin tức',
    author: 'Nguyễn Văn An',
    authorAvatar: 'https://i.pravatar.cc/100?img=1',
    authorPosition: 'Biên tập viên Du lịch',
    readTime: '4 phút đọc',
    viewCount: 2458,
    commentCount: 25,
    tags: ['du lịch quốc tế', 'COVID-19', 'mở cửa du lịch', 'Việt Nam'],
    relatedNews: [2, 3, 5],
    keywords: [],
    description: '',
    location: '',
    contentType: 'news',
    createdAt: '',
    updatedAt: '',
  },
];
