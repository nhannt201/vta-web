import React, { useState } from 'react';
import { EnvelopeIcon } from "@heroicons/react/24/outline";

interface NewsletterProps {
  darkMode?: boolean;
}

const Newsletter: React.FC<NewsletterProps> = ({ darkMode = false }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log('Newsletter subscription for:', email);
    // Reset form after submission
    setEmail('');
  };

  // Define styles based on darkMode
  const iconContainerStyles = darkMode 
    ? "bg-blue-900 text-blue-200" 
    : "bg-blue-50 text-blue-600";
  
  const headingStyles = darkMode 
    ? "text-white" 
    : "text-gray-800";
  
  const descriptionStyles = darkMode 
    ? "text-gray-300" 
    : "text-gray-600";
  
  const inputStyles = darkMode 
    ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-500 focus:border-blue-500" 
    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500";

  return (
    <div className="p-4 bg-gray-800 rounded-xl border border-gray-700 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${iconContainerStyles}`}>
          <EnvelopeIcon className="w-6 h-6" />
        </div>
        <h4 className={`text-lg font-semibold ${headingStyles} mb-0`}>
          Nhận thông tin ưu đãi
        </h4>
      </div>
      <p className={`text-sm ${descriptionStyles}`}>
        Đăng ký để nhận khuyến mãi và cập nhật mới nhất từ Vietnam Tickets
      </p>
      <form className="flex flex-col gap-2 w-full" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email của bạn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`rounded-lg px-3 py-2 border ${inputStyles}`}
          required
        />
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300 font-medium"
        >
          Đăng ký
        </button>
      </form>
    </div>
  );
};

export default Newsletter;
