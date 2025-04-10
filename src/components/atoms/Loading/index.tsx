import React from 'react';
import Image from 'next/image';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    fullScreen?: boolean;
    showText?: boolean;
    bgColor?: string;
    iconOnly?: boolean;
}

const Loading: React.FC<LoadingProps> = ({
    size = 'md',
    fullScreen = false,
    showText = true,
    bgColor = 'bg-gray-900',
    iconOnly = false,
}) => {
    // Size mappings for different elements
    const sizes = {
        sm: {
            icon: 'h-10 w-10',
            spinner: 'h-8 w-8 border-t-1 border-b-1',
            text: 'text-sm',
            subtext: 'text-xs',
        },
        md: {
            icon: 'h-16 w-16',
            spinner: 'h-10 w-10 border-t-2 border-b-2',
            text: 'text-base',
            subtext: 'text-sm',
        },
        lg: {
            icon: 'h-20 w-20',
            spinner: 'h-12 w-12 border-t-2 border-b-2',
            text: 'text-lg',
            subtext: 'text-sm',
        },
    };

    const currentSize = sizes[size];

    // If we just want the icon (for inline use)
    if (iconOnly) {
        return (
            <div className="flex items-center justify-center">
                <div className={`animate-spin rounded-full ${currentSize.spinner} border-blue-500`}></div>
            </div>
        );
    }

    // Container class based on fullScreen prop
    const containerClass = fullScreen
        ? `min-h-screen flex flex-col items-center justify-center ${bgColor}`
        : `w-full py-10 flex flex-col items-center justify-center ${bgColor}`;

    return (
        <div className={containerClass}>
            <div className="text-center">
                {/* Android Chrome icon */}
                <div className={`relative ${currentSize.icon} mb-6 mx-auto animate-pulse`}>
                    <Image
                        src="/android-chrome-192x192.png"
                        alt="Vietnam Tickets"
                        fill
                        sizes={size === 'sm' ? '40px' : size === 'md' ? '64px' : '80px'}
                        priority
                    />
                </div>

                {/* Spinning loading indicator */}
                <div className={`animate-spin rounded-full ${currentSize.spinner} border-blue-500 mx-auto mb-4`}></div>

                {showText && (
                    <>
                        <p className={`text-white font-medium ${currentSize.text}`}>Đang tải...</p>
                        <p className={`text-gray-400 mt-2 ${currentSize.subtext}`}>Vietnam Tickets</p>
                    </>
                )}
            </div>
        </div>
    );
};

export default Loading;
