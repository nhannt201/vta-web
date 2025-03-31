import React from 'react';
import { ClockIcon, CurrencyDollarIcon, ShieldCheckIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

const HotelPolicies: React.FC = () => {
  return (
    <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6 flex items-center">
        <ShieldCheckIcon className="h-6 w-6 text-blue-500 mr-2" />
        Chính sách khách sạn
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Nhận/trả phòng */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <ClockIcon className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-medium text-gray-900">Giờ nhận/trả phòng</h3>
          </div>
          <ul className="text-gray-700 space-y-3">
            <li className="flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2 flex-shrink-0"></span>
              <span>Nhận phòng: <span className="font-medium">từ 14:00</span></span>
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-2 flex-shrink-0"></span>
              <span>Trả phòng: <span className="font-medium">trước 12:00</span></span>
            </li>
            <li className="flex items-center text-sm text-gray-500 mt-2">
              <span>Nhận phòng sớm/trả phòng muộn có thể phụ thu thêm</span>
            </li>
          </ul>
        </div>
        
        {/* Chính sách hủy phòng */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <CurrencyDollarIcon className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-medium text-gray-900">Chính sách hủy phòng</h3>
          </div>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Hủy phòng trước 3 ngày: <span className="font-medium text-green-600">Hoàn tiền 100%</span></span>
            </p>
            <p className="flex items-start">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Hủy phòng trong vòng 1-3 ngày: <span className="font-medium text-amber-600">Hoàn tiền 50%</span></span>
            </p>
            <p className="flex items-start">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Hủy phòng trong 24h: <span className="font-medium text-red-600">Không hoàn tiền</span></span>
            </p>
          </div>
        </div>
        
        {/* Trẻ em & Phụ thu */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <QuestionMarkCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-medium text-gray-900">Trẻ em & Phụ thu</h3>
          </div>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start">
              <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Trẻ em dưới 5 tuổi: <span className="font-medium">Miễn phí</span></span>
            </p>
            <p className="flex items-start">
              <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Trẻ em từ 5-12 tuổi: <span className="font-medium">Phụ thu 50%</span></span>
            </p>
            <p className="flex items-start">
              <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Người lớn thêm: <span className="font-medium">Phụ thu 100%</span></span>
            </p>
          </div>
        </div>
        
        {/* Chính sách chung */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <ShieldCheckIcon className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-medium text-gray-900">Chính sách chung</h3>
          </div>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start">
              <span className="w-3 h-3 bg-gray-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Yêu cầu giấy tờ tùy thân khi nhận phòng</span>
            </p>
            <p className="flex items-start">
              <span className="w-3 h-3 bg-gray-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Đặt cọc khi nhận phòng (thẻ tín dụng/tiền mặt)</span>
            </p>
            <p className="flex items-start">
              <span className="w-3 h-3 bg-gray-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
              <span>Không hút thuốc trong khuôn viên</span>
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center text-sm text-gray-500">
        <p>Để biết thêm thông tin chi tiết về chính sách, vui lòng liên hệ với khách sạn trực tiếp.</p>
      </div>
    </div>
  );
};

export default HotelPolicies;
