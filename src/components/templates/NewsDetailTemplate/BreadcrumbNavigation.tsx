'use client';
import React from 'react';
import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { NewsItem } from '@/types/news';

interface BreadcrumbNavigationProps {
    article: NewsItem;
}

const BreadcrumbNavigation: React.FC<BreadcrumbNavigationProps> = ({ article }) => {
    return (
        <nav className="flex items-center text-xs sm:text-sm text-black p-4 mb-4 rounded-2xl shadow-md border border-gray-100 bg-white w-full">
            <ol className="flex flex-wrap w-full">
                <li className="flex items-center mr-1 sm:mr-2">
                    <Link
                        href="/tin-tuc"
                        className="hover:text-blue-600 transition-colors font-bold uppercase"
                    >
                        Tin tức
                    </Link>
                </li>
                {article.category && (
                    <>
                        <li className="flex items-center mr-1 sm:mr-2">
                            <ChevronRightIcon className="h-3 w-3" />
                        </li>
                        <li className="flex items-center mr-1 sm:mr-2">
                            <Link
                                href={`/tin-tuc#category-${article.category.slug}`}
                                className="hover:text-blue-600 transition-colors font-bold uppercase"
                            >
                                {article.category.name}
                            </Link>
                        </li>
                    </>
                )}

                <li className="flex items-center mr-1 sm:mr-2">
                    <ChevronRightIcon className="h-3 w-3" />
                </li>
                <li className="w-full sm:w-auto">
                    <span className="text-blue-700 font-bold uppercase block break-words" title={article.title}>
                        {article.title}
                    </span>
                </li>
            </ol>
        </nav>
    );
};

export default BreadcrumbNavigation;
