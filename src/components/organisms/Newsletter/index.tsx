import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EnvelopeIcon } from "@heroicons/react/24/outline";

interface NewsletterProps {
  darkMode?: boolean;
  compact?: boolean;
}

const Newsletter: React.FC<NewsletterProps> = ({ darkMode = false, compact = false }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log('Newsletter subscription for:', email);
    // Show success message
    setIsSubmitted(true);
    // Reset form after submission
    setTimeout(() => {
      setEmail('');
      setIsSubmitted(false);
    }, 3000);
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

  const containerStyles = darkMode 
    ? "bg-gray-800 border-gray-700" 
    : "bg-white border-gray-200";

  // For compact version (footer)
  if (compact) {
    return (
      <div className={`rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h4 className={`text-base font-semibold mb-2 ${headingStyles}`}>
          Đăng ký nhận thông tin
        </h4>
        <p className={`text-sm ${descriptionStyles} mb-3`}>
          Nhận thông tin ưu đãi và cập nhật mới nhất từ Vietnam Tickets
        </p>
        
        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center py-2 rounded ${darkMode ? 'bg-green-900 text-green-100' : 'bg-green-100 text-green-800'}`}
          >
            Cảm ơn bạn đã đăng ký!
          </motion.div>
        ) : (
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`rounded-md px-3 py-2 text-sm border ${inputStyles}`}
              required
            />
            <button
              type="submit"
              className="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-300 text-sm font-medium"
            >
              Đăng ký
            </button>
          </form>
        )}
      </div>
    );
  }

  // Regular version
  return (
    <div className={`p-4 ${containerStyles} rounded-xl border flex flex-col gap-4`}>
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
      
      {isSubmitted ? (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center py-3 rounded ${darkMode ? 'bg-green-900 text-green-100' : 'bg-green-100 text-green-800'}`}
        >
          Cảm ơn bạn đã đăng ký!
        </motion.div>
      ) : (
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
      )}
    </div>
  );
};

export default Newsletter;
