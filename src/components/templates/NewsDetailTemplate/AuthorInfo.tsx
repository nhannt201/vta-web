'use client';
import React from 'react';
import Image from 'next/image';
import { UserCircleIcon } from '@heroicons/react/24/solid';
import { NewsItem } from '@/types/news';

interface AuthorInfoProps {
  article: NewsItem;
}

const AuthorInfo: React.FC<AuthorInfoProps> = ({ article }) => {
  // If author information is set to be hidden or if there's no author data, don't render anything
  if (article.hideAuthor || !article.createdByUser) {
    return null;
  }

  // Get creator information if available
  const creatorName = article.createdByUser?.fullName
    ? `${article.createdByUser.fullName} - Vietnam Tickets`
    : 'Vietnam Tickets';
  const creatorIntroduce = article.createdByUser?.introduce;

  // Default image for now
  const authorImage = '/favicon.ico';

  return (
    <div className="py-5 md:py-6 border-t border-b border-gray-100 my-8 md:my-10">
      <div className="flex items-center">
        <div className="flex-shrink-0 mr-4">
          {authorImage ? (
            <Image
              src={authorImage}
              alt={creatorName}
              width={48}
              height={48}
              className="rounded-full object-cover"
            />
          ) : (
            <UserCircleIcon className="h-12 w-12 text-gray-400" />
          )}
        </div>
        <div>
          <div className="font-medium text-gray-900 text-base md:text-lg">{creatorName}</div>
          {creatorIntroduce && (
            <div className="text-sm md:text-base italic text-gray-600 mt-1.5">
              &quot;{creatorIntroduce}&quot;
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorInfo;
