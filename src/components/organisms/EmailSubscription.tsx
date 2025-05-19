import React, { useState } from 'react';
import { EnvelopeIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { subscribeToNewsletter } from '@/actions/subscriptionActions';

interface EmailSubscriptionProps {
  variant?: 'default' | 'news';
}

const EmailSubscription: React.FC<EmailSubscriptionProps> = ({ variant = 'default' }) => {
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
  // Default (larger) variant
  const renderDefaultVariant = () => {
    return (
      <div className="bg-white rounded-2xl shadow-md overflow-hidden p-4 sm:p-5 md:p-6 lg:p-8">
        <div className="md:flex items-center justify-between">
          <div className="md:w-1/2 mb-4 md:mb-0 md:pr-4 lg:pr-8">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900">
              Đăng ký nhận tin mới nhất
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              Cập nhật các tin tức mới và ưu đãi đặc biệt về du lịch qua email.
              Chúng tôi cam kết không gửi spam và bạn có thể hủy đăng ký bất cứ
              lúc nào.
            </p>
          </div>
          <div className="md:w-1/2">
            {renderForm(false)}
          </div>
        </div>
      </div>
    );
  };
  // News (compact) variant
  const renderNewsVariant = () => {
    return (
      <div className="bg-white rounded-2xl shadow-md overflow-hidden p-4 sm:p-5">
        <div>
          <div className="mb-3">
            <h2 className="text-base sm:text-lg font-semibold mb-2 text-gray-900">
              Nhận tin tức mới nhất
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-3">
              Nhận thông tin ưu đãi và tin tức du lịch qua email.
            </p>
          </div>
          <div>
            {renderForm(true)}
          </div>
        </div>
      </div>
    );
  };

  // Shared form rendering with compact parameter
  const renderForm = (compact: boolean) => {
    if (isSubmitted) {
      return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border-l-4 border-green-500 p-3 flex items-center text-green-700 animate-fadeIn">
          <CheckCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-green-600 flex-shrink-0" />
          <span className="text-xs sm:text-sm font-medium">
            {compact ? 'Đăng ký thành công!' : 'Đăng ký thành công! Cảm ơn bạn đã đăng ký.'}
          </span>
        </div>
      );
    }

    return (
      <form
        onSubmit={handleEmailSubscribe}
        className={`flex ${compact ? 'flex-col gap-2' : 'flex-col sm:flex-row gap-2 sm:gap-3'}`}
      >
        <div className="flex-grow">
          <div className="relative">
            <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            <input
              type="email"
              placeholder="Nhập địa chỉ email của bạn"
              className={`w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 rounded-lg bg-white border ${error ? 'border-red-400 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                } focus:border-transparent text-gray-800 text-sm`}
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
          {error && (
            <div className="mt-1 flex items-center text-red-600 text-xs sm:text-sm">
              <ExclamationCircleIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
        <button
          type="submit"
          className={`py-2 sm:py-2.5 px-4 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'
            }`}
          disabled={isLoading}
        >
          {isLoading ? 'Đang xử lý...' : (compact ? 'Đăng ký' : 'Đăng ký ngay')}
        </button>
      </form>
    );
  };

  // Main render logic
  return variant === 'news' ? renderNewsVariant() : renderDefaultVariant();
};

export default EmailSubscription;
