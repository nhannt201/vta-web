import React from 'react';
import {
  ClockIcon,
  ShieldExclamationIcon,
  BookmarkIcon,
  HomeIcon,
} from '@heroicons/react/24/outline';

const ThingsToKnow: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Những điều cần biết</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Check-in/Check-out rules */}
        <div>
          <div className="flex items-center mb-3">
            <ClockIcon className="h-5 w-5 text-gray-600 mr-2" />
            <h3 className="font-medium text-gray-800">
              Giờ check-in/check-out
            </h3>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Nhận phòng: 14:00 - 22:00</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Trả phòng: trước 12:00</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-yellow-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Có thể nhận phòng trễ (thông báo trước)</span>
            </li>
          </ul>
        </div>

        {/* House rules */}
        <div>
          <div className="flex items-center mb-3">
            <HomeIcon className="h-5 w-5 text-gray-600 mr-2" />
            <h3 className="font-medium text-gray-800">Nội quy khách sạn</h3>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-gray-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Không hút thuốc</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-gray-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Thú cưng không được phép</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-gray-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Không tổ chức tiệc/sự kiện</span>
            </li>
          </ul>
        </div>

        {/* Safety & Property */}
        <div>
          <div className="flex items-center mb-3">
            <ShieldExclamationIcon className="h-5 w-5 text-gray-600 mr-2" />
            <h3 className="font-medium text-gray-800">An toàn & Bảo đảm</h3>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Camera an ninh/thiết bị ghi hình</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Có bảo vệ 24/7</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-2 flex-shrink-0"></span>
              <span>Két an toàn tại quầy lễ tân</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center mb-3">
          <BookmarkIcon className="h-5 w-5 text-gray-600 mr-2" />
          <h3 className="font-medium text-gray-800">
            Chính sách hủy đặt phòng
          </h3>
        </div>
        <p className="text-sm text-gray-600">
          Miễn phí hủy đặt phòng khi hủy trước 48 giờ so với giờ nhận phòng. Nếu
          hủy muộn hơn hoặc không đến, khách sạn sẽ thu phí một đêm đầu tiên.
        </p>
      </div>
    </div>
  );
};

export default ThingsToKnow;
