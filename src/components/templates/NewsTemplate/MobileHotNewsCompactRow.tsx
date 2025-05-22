import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FireIcon } from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';
import { NewsCategoryBadge } from './NewsCard';

interface MobileHotNewsCompactRowProps {
  hotNews: NewsItem[];
  startIndex?: number;
}

const MobileHotNewsCompactRow: React.FC<MobileHotNewsCompactRowProps> = ({
  hotNews,
  startIndex = 0,
}) => {
  // Select only a subset of hot news to display in compact format
  const displayNews = hotNews.slice(startIndex);

  if (displayNews.length === 0) return null;

  return (
    <div className="mb-4 md:hidden">
      <h3 className="text-sm xs:text-base font-medium text-gray-800 mb-2 flex items-center whitespace-nowrap overflow-hidden text-ellipsis w-full">
        <FireIcon className="h-3.5 w-3.5 xs:h-4 xs:w-4 text-red-600 mr-1.5 flex-shrink-0" />
        <span className="truncate">Tin nổi bật khác</span>
      </h3>      {/* Horizontal scrollable row using NewsCard for consistency */}
      <div className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar snap-x snap-mandatory">
        {displayNews.map(news => (
          <div key={news.id} className="flex-shrink-0 w-40 snap-start">
            <Link href={`/${news.slug}`} className="block h-full" prefetch>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full">
                <div className="relative h-24 w-full flex-shrink-0">
                  <Image
                    src={news.image?.url || '/images/placeholder.jpg'}
                    alt={news.title}
                    fill
                    sizes="160px"
                    className="object-cover"
                    priority={true}
                  />
                  {news.isHot && (
                    <div className="absolute top-1 right-1 bg-red-600 text-white px-1.5 py-0.5 rounded-sm text-[9px] font-medium flex items-center gap-0.5">
                      <FireIcon className="h-2 w-2" />
                      <span>Hot</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-1">
                    <div className="flex items-center gap-1 text-white/90 text-[9px]">
                      {/* Replace hardcoded blue color with NewsCategoryBadge */}
                      <NewsCategoryBadge
                        category={news.category?.name || 'Tin tức'}
                        color={news.category?.color}
                      />
                    </div>                </div>
                </div>

                <div className="p-2 flex flex-col flex-grow">
                  <h4
                    className="text-xs xs:text-sm font-medium text-gray-800 overflow-hidden line-clamp-2"
                    style={{
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: 2,
                    }}
                  >
                    {news.title}
                  </h4>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileHotNewsCompactRow;
