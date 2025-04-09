'use client';
import React from 'react';
import Image from 'next/image';
import { NewsContentItem } from '@/types/content';

interface AuthorInfoProps {
  article: NewsContentItem;
}

const AuthorInfo: React.FC<AuthorInfoProps> = ({ article }) => {
  return (
    <div className="mt-6 md:mt-8 pt-6 border-t border-gray-100">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={article.authorAvatar || 'https://via.placeholder.com/80'}
            alt={article.author}
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-1">{article.author}</h4>
          {article.authorPosition && (
            <p className="text-sm text-gray-600 mb-2">
              {article.authorPosition}
            </p>
          )}
          <p className="text-sm text-gray-700">
            Chuyên gia du lịch với hơn 5 năm kinh nghiệm khám phá các điểm đến
            hấp dẫn tại Việt Nam. Luôn tìm kiếm những trải nghiệm độc đáo và
            chia sẻ kiến thức du lịch hữu ích.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthorInfo;
