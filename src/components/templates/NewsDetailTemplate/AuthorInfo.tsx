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
  // Get creator information if available
  const creatorName = `${article.createdByUser?.fullName} - Vietnam Tickets`;
  const creatorIntroduce = article.createdByUser?.introduce;

  // Default image for now
  const authorImage = "/favicon.ico";

  // Format the publication date
  const formattedDate = article.publishedAt
    ? formatDate((article.publishedAt))
    : 'Chưa xuất bản';

  return (
    <div className="py-4 border-t border-b border-gray-100 my-6 md:my-8">
      <div className="flex items-center">
        <div className="flex-shrink-0 mr-3">
          {authorImage ? (
            <Image
              src={authorImage}
              alt={creatorName}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          ) : (
            <UserCircleIcon className="h-10 w-10 text-gray-400" />
          )}
        </div>
        <div>
          <div className="font-medium text-gray-900">{creatorName}</div>
          {creatorIntroduce && (
            <div className="text-sm italic text-gray-600 mt-1">"{creatorIntroduce}"</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorInfo;
