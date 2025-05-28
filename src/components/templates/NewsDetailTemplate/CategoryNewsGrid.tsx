'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Category, NewsItem } from '@/types/news';
import { formatDate } from '@/utils/dateUtils';
import { ChevronRightIcon, NewspaperIcon } from '@heroicons/react/24/outline';

interface CategoryNewsGridProps {
    category: Category;
    articles: NewsItem[];
}

const CategoryNewsGrid: React.FC<CategoryNewsGridProps> = ({ category, articles }) => {
    // Helper function to check if image has a specific format
    const hasFormat = (item: NewsItem, format: string): boolean => {
        return Boolean(
            item.image?.formats &&
            item.image.formats[format as keyof typeof item.image.formats] &&
            item.image.formats[format as keyof typeof item.image.formats]?.url
        );
    };

    // Helper function to get a specific image format URL
    const getFormatUrl = (item: NewsItem, format: string): string | null => {
        if (hasFormat(item, format) && item.image && item.image.formats) {
            const formatData = item.image.formats[format as keyof typeof item.image.formats];
            if (formatData && formatData.url) {
                return formatData.url;
            }
        }
        return null;
    };

    // Helper function to check if image URL is valid
    const hasValidImage = (item: NewsItem) => {
        return Boolean(item.image && item.image.url && item.image.url.trim() !== '');
    };

    // Get the best image URL based on availability
    const getBestImageUrl = (item: NewsItem): string | null => {
        // First try to get the appropriate format
        const smallUrl = getFormatUrl(item, 'small');
        if (smallUrl) return smallUrl;

        const thumbnailUrl = getFormatUrl(item, 'thumbnail');
        if (thumbnailUrl) return thumbnailUrl;

        if (hasValidImage(item) && item.image?.url) {
            return item.image.url;
        }
        return null;
    };

    if (!articles || articles.length === 0) {
        return null;
    } return (
        <div className="my-6 md:my-8 lg:my-12">
            {/* Header section with improved mobile layout */}
            <div className="border-b border-gray-200 mb-4 pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                            Cùng chuyên mục
                        </h2>
                        {category && (
                            <span
                                className={`inline-flex items-center text-xs sm:text-sm font-medium rounded-full px-2.5 py-1 w-fit ${!category.color ? 'bg-blue-100 text-blue-800' : ''}`}
                                style={
                                    category.color
                                        ? { backgroundColor: `${category.color}20`, color: category.color }
                                        : {}
                                }
                            >
                                {category.name}
                            </span>
                        )}
                    </div>

                    <Link
                        href={`/tim-kiem?q=${category.name}`}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition-colors duration-200 self-start sm:self-auto"
                    >
                        Xem tất cả <ChevronRightIcon className="h-4 w-4" />
                    </Link>
                </div>
            </div>            {/* Grid with improved mobile responsiveness */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {articles.slice(0, 5).map(item => {
                    const imageUrl = getBestImageUrl(item);
                    // Collect all available formats for srcSet
                    const formatUrls = {
                        thumbnail: getFormatUrl(item, 'thumbnail'),
                        small: getFormatUrl(item, 'small'),
                        medium: getFormatUrl(item, 'medium'),
                        large: getFormatUrl(item, 'large'),
                        original: hasValidImage(item) && item.image?.url ? item.image.url : null,
                    };

                    return (
                        <Link
                            key={item.id}
                            href={`/${item.slug}`}
                            className="group bg-white rounded-lg sm:rounded-xl lg:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col touch-manipulation"
                        >
                            {/* Image container with improved aspect ratio for mobile */}
                            <div className="aspect-[3/2] sm:aspect-[4/3] relative overflow-hidden">
                                {imageUrl ? (
                                    <Image
                                        src={imageUrl}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 480px) 100vw, (max-width: 640px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                        blurDataURL={formatUrls.thumbnail || undefined}
                                        placeholder={formatUrls.thumbnail ? "blur" : undefined}
                                        onError={(e) => {
                                            // Try fallback formats if the current one fails
                                            const imgElement = e.currentTarget as HTMLImageElement;
                                            if (formatUrls.small && imgElement.src !== formatUrls.small) {
                                                imgElement.src = formatUrls.small;
                                            } else if (formatUrls.original && imgElement.src !== formatUrls.original) {
                                                imgElement.src = formatUrls.original;
                                            }
                                        }}
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full w-full bg-gray-100">
                                        <NewspaperIcon className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400" />
                                    </div>
                                )}
                            </div>

                            {/* Content with improved mobile typography */}
                            <div className="p-2.5 sm:p-3 lg:p-4 flex-1 flex flex-col">
                                <h3 className="font-medium text-gray-900 line-clamp-2 text-sm sm:text-sm lg:text-base group-hover:text-blue-600 transition-colors leading-tight">
                                    {item.title}
                                </h3>

                                <div className="text-xs text-gray-500 mt-auto pt-2 sm:pt-2.5">
                                    {formatDate(item.publishedAt || item.createdAt)}
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default CategoryNewsGrid;
