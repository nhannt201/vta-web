import React, { useState } from 'react';
import { EnvelopeIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { subscribeToNewsletter } from '@/actions/subscriptionActions';

const EmailSubscription: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEmailSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Call the server action to subscribe the email
      const result = await subscribeToNewsletter(email, 'website-newsletter-form');

      // Check if we got an error object back
      if ('error' in result) {
        setError(result.error);
        return;
      }

      setIsSubmitted(true);

      // Clear the form after 5 seconds
      setTimeout(() => {
        setEmail('');
        setIsSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error('Error subscribing to newsletter:', err);
      setError(
        err instanceof Error 
          ? err.message 
          : 'Có lỗi khi đăng ký. Vui lòng thử lại sau.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-blue-50 rounded-xl p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="md:flex items-center justify-between">
        <div className="md:w-1/2 mb-4 md:mb-0 md:pr-4 lg:pr-8">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900">
            Đăng ký nhận tin mới nhất
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-600">
            Cập nhật các tin tức mới và ưu đãi đặc biệt về du lịch qua email.
            Chúng tôi cam kết không gửi spam và bạn có thể hủy đăng ký bất cứ
            lúc nào.
          </p>
        </div>
        <div className="md:w-1/2">
          {isSubmitted ? (
            <div className="bg-white border border-green-300 shadow-sm rounded-lg p-3 sm:p-4 flex items-center text-green-700 animate-fadeIn">
              <CheckCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-green-600" />
              <span className="text-xs sm:text-sm md:text-base font-medium">
                Đăng ký thành công! Cảm ơn bạn đã đăng ký.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleEmailSubscribe}
              className="flex flex-col sm:flex-row gap-2 sm:gap-3"
            >
              <div className="flex-grow">
                <div className="relative">
                  <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Nhập địa chỉ email của bạn"
                    className={`w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 rounded-lg bg-white border ${error ? 'border-red-400 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      } focus:border-transparent text-gray-800 text-xs sm:text-sm`}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </div>
                {error && (
                  <div className="mt-1 flex items-center text-red-600 text-xs">
                    <ExclamationCircleIcon className="h-3 w-3 mr-1" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
              <button
                type="submit"
                className={`py-2 sm:py-3 px-4 sm:px-6 bg-blue-600 text-white text-xs sm:text-sm md:text-base font-medium rounded-lg transition-colors whitespace-nowrap ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'
                  }`}
                disabled={isLoading}
              >
                {isLoading ? 'Đang xử lý...' : 'Đăng ký ngay'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailSubscription;
