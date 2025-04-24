'use client';
import React from 'react';
import Image from 'next/image';
import { UserCircleIcon } from '@heroicons/react/24/solid';
import { NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';

interface AuthorInfoProps {
  article: NewsItem;
}

const AuthorInfo: React.FC<AuthorInfoProps> = ({ article }) => {
  // Use fixed author info for now, would come from article.author in the future
  const authorName = "Vietnam Tickets";
  const authorImage = "/images/logo-icon.png";

  // Format the publication date
  const formattedDate = article.publishedAt
    ? formatDate(new Date(article.publishedAt))
    : 'Chưa xuất bản';

  return (
    <div className="flex items-center py-4 border-t border-b border-gray-100 my-6 md:my-8">
      <div className="flex-shrink-0 mr-3">
        {authorImage ? (
          <Image
            src={authorImage}
            alt={authorName}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
        ) : (
          <UserCircleIcon className="h-10 w-10 text-gray-400" />
        )}
      </div>
      <div>
        <div className="font-medium text-gray-900">{authorName}</div>
        <div className="text-sm text-gray-500">Đăng ngày {formattedDate}</div>
      </div>
    </div>
  );
};

export default AuthorInfo;
