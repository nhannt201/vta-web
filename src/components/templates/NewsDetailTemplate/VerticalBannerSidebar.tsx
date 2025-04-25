'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface VerticalBannerProps {
    title: string;
    subtitle?: string;
    imageUrl: string;
    linkUrl: string;
    linkText: string;
    altText?: string;
    height?: number;
}

const VerticalBannerSidebar: React.FC<VerticalBannerProps> = ({
    title,
    subtitle,
    imageUrl,
    linkUrl,
    linkText,
    altText = 'Banner image',
    height = 300,
}) => {
    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
            {/* Banner Image */}
            <div className="relative w-full" style={{ height: `${height}px` }}>
                <Image
                    src={imageUrl}
                    alt={altText}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                    priority
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                {/* Content positioned at the bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-bold text-xl mb-1">{title}</h3>
                    {subtitle && <p className="text-sm text-white/90 mb-3">{subtitle}</p>}

                    <Link
                        href={linkUrl}
                        className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 transition-all font-medium text-sm"
                    >
                        {linkText}
                        <ChevronRightIcon className="h-4 w-4 ml-1" />
                    </Link>
                </div>
            </div>

            {/* Optional: Additional information or secondary CTA below the banner */}
            <div className="p-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span>Đặt vé dễ dàng</span>
                    </div>
                    <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span>Giá tốt nhất</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerticalBannerSidebar;
