'use client';
import React from 'react';
import Link from 'next/link';
import { ChevronRightIcon, NewspaperIcon } from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';

interface BreadcrumbNavigationProps {
    article: NewsItem;
}

const BreadcrumbNavigation: React.FC<BreadcrumbNavigationProps> = ({ article }) => {
    return (
        <nav className="flex items-center flex-wrap text-xs sm:text-sm text-gray-600 py-3 px-4 mb-4 bg-gray-50 rounded-lg shadow-sm border border-gray-100">
            <ol className="flex items-center flex-wrap space-x-1 sm:space-x-2">
                <li className="flex items-center">
                    <Link
                        href="/tin-tuc"
                        className="flex items-center hover:text-blue-600 transition-colors"
                    >
                        <NewspaperIcon className="h-3.5 w-3.5 mr-1 sm:mr-1.5" />
                        <span>Tin tức</span>
                    </Link>
                </li>
                {article.category && (
                    <>
                        <li>
                            <ChevronRightIcon className="h-3 w-3" />
                        </li>
                        <li className="flex items-center">
                            <Link
                                href={`/tin-tuc?category=${article.category.slug}`}
                                className="hover:text-blue-600 transition-colors"
                                style={{ color: article.category.color || undefined }}
                            >
                                {article.category.name}
                            </Link>
                        </li>
                    </>
                )}

                <li>
                    <ChevronRightIcon className="h-3 w-3" />
                </li>
                <li className="flex items-center max-w-[180px] sm:max-w-xs md:max-w-sm overflow-hidden whitespace-nowrap">
                    <span className="text-gray-700 font-medium truncate" title={article.title}>
                        {article.title}
                    </span>
                </li>
            </ol>
        </nav>
    );
};

export default BreadcrumbNavigation;
