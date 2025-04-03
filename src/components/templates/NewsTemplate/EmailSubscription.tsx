import React, { useState } from "react";
import { EnvelopeIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

const EmailSubscription: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email subscription logic here
    setIsSubmitted(true);
    // Clear the form after 5 seconds
    setTimeout(() => {
      setEmail("");
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <div className="bg-blue-50 rounded-xl p-5 sm:p-6 md:p-8 lg:p-10">
      <div className="md:flex items-center justify-between">
        <div className="md:w-1/2 mb-6 md:mb-0 md:pr-6 lg:pr-10">
          <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-900">
            Đăng ký nhận tin mới nhất
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Cập nhật các tin tức mới và ưu đãi đặc biệt về du lịch qua email.
            Chúng tôi cam kết không gửi spam và bạn có thể hủy đăng ký bất cứ
            lúc nào.
          </p>
        </div>
        <div className="md:w-1/2">
          {isSubmitted ? (
            <div className="bg-white border border-green-300 shadow-sm rounded-lg p-4 flex items-center text-green-700 animate-fadeIn">
              <CheckCircleIcon className="h-5 w-5 mr-2 text-green-600" />
              <span className="font-medium">
                Đăng ký thành công! Cảm ơn bạn đã đăng ký.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleEmailSubscribe}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="flex-grow">
                <div className="relative">
                  <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Nhập địa chỉ email của bạn"
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="py-3 px-6 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                Đăng ký ngay
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailSubscription;
