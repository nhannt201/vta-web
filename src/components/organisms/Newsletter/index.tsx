'use client';
import React, { useState } from 'react';
import { subscribeToNewsletter } from '@/actions/subscriptionActions';
import toast from 'react-hot-toast';

interface NewsletterProps {
  source?: string;
  className?: string;
}

const Newsletter: React.FC<NewsletterProps> = ({
  source = 'home-newsletter',
  className = ''
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Validate email
  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  };

  // Handle newsletter subscription
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email) {
      setError('Vui lòng nhập địa chỉ email');
      return;
    }

    if (!validateEmail(email)) {
      setError('Email không hợp lệ');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await subscribeToNewsletter(email, source);

      // Check if we got an error object back
      if ('error' in result) {
        setError(result.error);
        toast.error(result.error);
        setIsSubmitting(false);
        return;
      }

      setIsSubmitted(true);
      toast.success('Cảm ơn bạn đã đăng ký nhận tin!');
      setEmail('');
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      setError('Có lỗi xảy ra, vui lòng thử lại sau.');
      toast.error('Có lỗi xảy ra, vui lòng thử lại sau');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={`py-12 bg-gradient-to-r from-blue-50 to-indigo-50 w-full ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section title with decorative elements */}
          <div className="flex items-center justify-center mb-6">
            <div className="h-px w-10 bg-blue-300 mr-4"></div>
            <h2 className="text-2xl font-bold text-gray-800 text-center">
              Cập nhật thông tin
            </h2>
            <div className="h-px w-10 bg-blue-300 ml-4"></div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <div className="p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-md">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-600 text-white flex-shrink-0 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-800 text-lg font-bold mb-1">
                    Đăng ký nhận thông tin ưu đãi
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base">
                    Nhận khuyến mãi và cập nhật mới nhất từ Vietnam Tickets về
                    điểm đến, khách sạn và vé máy bay giá tốt.
                  </p>
                </div>
              </div>

              <div className="w-full md:w-auto flex-1 max-w-md mt-4 md:mt-0 px-2 sm:px-0">
                {isSubmitted ? (
                  <div className="text-center py-3 px-6 rounded-lg bg-green-50 border border-green-200 text-green-700">
                    <div className="flex items-center justify-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Cảm ơn bạn đã đăng ký!</span>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="w-full">
                    <div className="flex flex-col sm:flex-row w-full gap-3">
                      <div className="relative w-full">
                        <input
                          type="email"
                          placeholder="Email của bạn"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          className={`rounded-lg px-4 py-3 text-base border w-full bg-gray-50 ${error ? 'border-red-500' : 'border-gray-200'
                            } text-gray-800 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          disabled={isSubmitting}
                        />
                        {error && (
                          <p className="absolute text-xs text-red-600 mt-1">{error}</p>
                        )}
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300 text-base font-medium whitespace-nowrap shadow-sm hover:shadow sm:w-auto w-full disabled:bg-blue-400 flex items-center justify-center"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Đang xử lý
                          </span>
                        ) : 'Đăng ký'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
