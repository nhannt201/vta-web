import React from 'react';
import { ShieldCheckIcon, PhoneIcon } from '@heroicons/react/24/outline';

const HotelPolicies: React.FC = () => {
  return (
    <div className="mt-6 md:mt-8 bg-white rounded-xl shadow-md p-4 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 flex items-center">
        <ShieldCheckIcon className="h-5 w-5 md:h-6 md:w-6 text-blue-500 mr-2" />
        Chính sách khách sạn
      </h2>

      {/* Giờ nhận phòng & trả phòng */}
      <div className="mb-5 md:mb-6">
        <h3 className="text-base md:text-lg font-medium text-gray-800 mb-2 md:mb-3 pb-2 border-b border-gray-100">
          Giờ nhận phòng & trả phòng
        </h3>
        <ul className="space-y-2 md:space-y-3 list-disc pl-4 md:pl-5 text-sm md:text-base text-gray-700">
          <li>
            <span className="font-medium">Nhận phòng:</span> 14:00 - 22:00
          </li>
          <li>
            <span className="font-medium">Trả phòng:</span> trước 12:00
          </li>
          <li>
            Khách sạn có thể cung cấp dịch vụ nhận phòng sớm hoặc trả phòng
            muộn, tùy thuộc vào tình trạng sẵn có và có thể phát sinh phí bổ
            sung.
          </li>
        </ul>
      </div>

      {/* Chính sách hủy phòng */}
      <div className="mb-5 md:mb-6">
        <h3 className="text-base md:text-lg font-medium text-gray-800 mb-2 md:mb-3 pb-2 border-b border-gray-100">
          Chính sách hủy phòng
        </h3>
        <ul className="space-y-2 md:space-y-3 list-disc pl-4 md:pl-5 text-sm md:text-base text-gray-700">
          <li>
            Hủy phòng <span className="font-semibold">trước 48 giờ</span> so với
            thời gian nhận phòng sẽ được{' '}
            <span className="font-semibold">hoàn tiền 100%</span> tiền đặt cọc.
          </li>
          <li>
            Hủy phòng trong vòng 24-48 giờ, bạn sẽ bị tính phí{' '}
            <span className="font-semibold">50%</span> giá trị đặt phòng.
          </li>
          <li>
            Hủy phòng trong vòng 24 giờ hoặc không đến, bạn sẽ phải thanh toán{' '}
            <span className="font-semibold">toàn bộ chi phí</span>.
          </li>
        </ul>
      </div>

      {/* Các quy định khác */}
      <div className="mb-5 md:mb-6">
        <h3 className="text-base md:text-lg font-medium text-gray-800 mb-2 md:mb-3 pb-2 border-b border-gray-100">
          Các quy định khác
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <ul className="space-y-1.5 md:space-y-2 list-disc pl-4 md:pl-5 text-sm md:text-base text-gray-700">
            <li>Không hút thuốc trong tất cả các khu vực của khách sạn</li>
            <li>Không mang vật nuôi vào khách sạn (trừ động vật hỗ trợ)</li>
          </ul>
          <ul className="space-y-1.5 md:space-y-2 list-disc pl-4 md:pl-5 text-sm md:text-base text-gray-700">
            <li>Yêu cầu xuất trình giấy tờ tùy thân có ảnh khi nhận phòng</li>
            <li>
              Có thể yêu cầu đặt cọc bằng tiền mặt hoặc thẻ tín dụng khi nhận
              phòng
            </li>
          </ul>
        </div>
      </div>

      {/* Thanh toán */}
      <div className="mb-5 md:mb-6">
        <h3 className="text-base md:text-lg font-medium text-gray-800 mb-2 md:mb-3 pb-2 border-b border-gray-100">
          Thanh toán
        </h3>
        <p className="text-sm md:text-base text-gray-700 mb-3">
          Khách sạn chấp nhận thanh toán bằng tiền mặt và các loại thẻ tín dụng
          phổ biến. Ngoài giá phòng, có thể phát sinh thêm thuế và phí dịch vụ
          theo quy định của địa phương.
        </p>
      </div>

      {/* Trẻ em & giường phụ */}
      <div className="mb-5 md:mb-6">
        <h3 className="text-base md:text-lg font-medium text-gray-800 mb-2 md:mb-3 pb-2 border-b border-gray-100">
          Trẻ em & giường phụ
        </h3>
        <ul className="space-y-1.5 md:space-y-2 list-disc pl-4 md:pl-5 text-sm md:text-base text-gray-700">
          <li>Trẻ em dưới 6 tuổi được ở miễn phí nếu sử dụng giường có sẵn.</li>
          <li>Khách sạn có thể cung cấp nôi cho trẻ sơ sinh theo yêu cầu.</li>
          <li>Giường phụ có thể được cung cấp với khoản phí bổ sung.</li>
        </ul>
      </div>

      {/* Khung thông tin quan trọng */}
      <div className="mt-5 md:mt-6 bg-blue-50 rounded-lg p-3 md:p-4 text-xs md:text-sm text-blue-700 border border-blue-100">
        <p className="font-medium mb-1 md:mb-2">Lưu ý quan trọng:</p>
        <p>
          Các chính sách có thể thay đổi tùy theo quy định của từng khách sạn và
          thời điểm đặt phòng. Vui lòng xác nhận chính sách chi tiết trực tiếp
          với khách sạn hoặc nhân viên đặt phòng.
        </p>
      </div>

      {/* CTA - Liên hệ để biết thêm thông tin */}
      <div className="mt-5 md:mt-6 text-center">
        <a
          href="tel:19003173"
          className="inline-flex items-center px-4 md:px-5 py-2 md:py-2.5 border border-blue-600 text-blue-600 text-sm md:text-base rounded-lg hover:bg-blue-50 transition font-medium"
        >
          <PhoneIcon className="h-4 w-4 md:h-5 md:w-5 mr-1.5 md:mr-2" />
          Liên hệ 19003173 để biết thêm thông tin
        </a>
      </div>
    </div>
  );
};

export default HotelPolicies;
