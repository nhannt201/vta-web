'use client';
import React from 'react';

const ShareButtons: React.FC = () => {
  // Function to handle sharing
  const handleShare = (platform: string) => {
    if (typeof window === 'undefined') return; // Đảm bảo chỉ chạy phía client

    const url = window.location.href;
    const title = document.title;

    switch (platform) {
      case 'facebook':
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          '_blank'
        );
        break;
      case 'twitter':
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            title
          )}&url=${encodeURIComponent(url)}`,
          '_blank'
        );
        break;
      case 'email':
        window.open(
          `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
          '_blank'
        );
        break;
      default:
        // Kiểm tra API clipboard có tồn tại không
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard
            .writeText(url)
            .then(() => {
              alert('Đã sao chép link vào clipboard!');
            })
            .catch(err => {
              console.error('Không thể sao chép: ', err);
            });
        } else {
          // Fallback nếu clipboard API không hỗ trợ
          const textArea = document.createElement('textarea');
          textArea.value = url;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          alert('Đã sao chép link (dùng fallback)!');
        }
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 md:gap-3.5">
      {/* Facebook */}
      <button
        onClick={() => handleShare('facebook')}
        className="cursor-pointer inline-flex items-center sm:items-center justify-center sm:justify-start gap-1.5 sm:gap-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm px-3 py-1.5 sm:px-3.5 sm:py-2 min-w-[36px] sm:min-w-auto"
        aria-label="Chia sẻ lên Facebook"
      >
        <svg
          className="h-3.5 w-3.5 sm:h-4 sm:w-4"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            clipRule="evenodd"
          />
        </svg>
        <span className="hidden sm:inline">Facebook</span>
      </button>

      {/* Twitter/X */}
      <button
        onClick={() => handleShare('twitter')}
        className="cursor-pointer inline-flex items-center sm:items-center justify-center sm:justify-start gap-1.5 sm:gap-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-xs sm:text-sm px-3 py-1.5 sm:px-3.5 sm:py-2 min-w-[36px] sm:min-w-auto"
        aria-label="Chia sẻ lên Twitter/X"
      >
        <svg
          className="h-3.5 w-3.5 sm:h-4 sm:w-4"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5549 21H20.7996L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z" />
        </svg>
        <span className="hidden sm:inline">Twitter</span>
      </button>

      {/* Email */}
      <button
        onClick={() => handleShare('email')}
        className="cursor-pointer inline-flex items-center sm:items-center justify-center sm:justify-start gap-1.5 sm:gap-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs sm:text-sm px-3 py-1.5 sm:px-3.5 sm:py-2 min-w-[36px] sm:min-w-auto"
        aria-label="Chia sẻ qua Email"
      >
        <svg
          className="h-3.5 w-3.5 sm:h-4 sm:w-4"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
          <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
        </svg>
        <span className="hidden sm:inline">Email</span>
      </button>

      {/* Copy Link */}
      <button
        onClick={() => handleShare('copy')}
        className="cursor-pointer inline-flex items-center sm:items-center justify-center sm:justify-start gap-1.5 sm:gap-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors text-xs sm:text-sm px-2.5 py-1.5 sm:px-3 sm:py-2 min-w-[32px] sm:min-w-auto"
        aria-label="Sao chép link"
      >
        <svg
          className="h-3.5 w-3.5 sm:h-4 sm:w-4"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M7.502 6h7.128A3.375 3.375 0 0118 9.375v9.375a3 3 0 003-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 00-.673-.05A3 3 0 0015 1.5h-1.5a3 3 0 00-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6zM13.5 3A1.5 1.5 0 0012 4.5h4.5A1.5 1.5 0 0015 3h-1.5z"
            clipRule="evenodd"
          />
          <path
            fillRule="evenodd"
            d="M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 013 20.625V9.375zM6 12a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H6.75a.75.75 0 01-.75-.75V12zm2.25 0a.75.75 0 01.75-.75h3.75a.75.75 0 010 1.5H9a.75.75 0 01-.75-.75zM6 15a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H6.75a.75.75 0 01-.75-.75V15zm2.25 0a.75.75 0 01.75-.75h3.75a.75.75 0 010 1.5H9a.75.75 0 01-.75-.75zM6 18a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H6.75a.75.75 0 01-.75-.75V18zm2.25 0a.75.75 0 01.75-.75h3.75a.75.75 0 010 1.5H9a.75.75 0 01-.75-.75z"
            clipRule="evenodd"
          />
        </svg>
        <span className="hidden sm:inline">Sao chép</span>
      </button>
    </div>
  );
};

export default ShareButtons;
