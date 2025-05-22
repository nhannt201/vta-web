'use client';

import { ContactConfig } from '@/types/siteConfig';
import { siteConfig } from '@/config/site';
import React from 'react';

interface SocialIconsInlineProps {
    socialLinks?: ContactConfig['socialLinks'];
}

const SocialIconsInline: React.FC<SocialIconsInlineProps> = ({ socialLinks }) => {
    // Sử dụng socialLinks từ props nếu có, nếu không dùng giá trị mặc định từ siteConfig
    const facebook = socialLinks?.facebook || siteConfig.social.facebook;
    const twitter = socialLinks?.twitter || siteConfig.social.twitter;
    const instagram = socialLinks?.instagram || siteConfig.social.instagram;
    const youtube = socialLinks?.youtube || "https://www.youtube.com/channel/vietnamtickets";
    const linkedin = socialLinks?.linkedin;
    const tiktok = socialLinks?.tiktok;
    const zalo = socialLinks?.zalo;

    return (
        <div className="flex items-center justify-center space-x-2">
            {facebook && (
                <>
                    <a
                        href={facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fillRule="evenodd"
                                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                clipRule="evenodd"
                            ></path>
                        </svg>
                    </a>
                    <span className="text-gray-600">/</span>
                </>
            )}

            {twitter && (
                <>
                    <a
                        href={twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                        </svg>
                    </a>
                    <span className="text-gray-600">/</span>
                </>
            )}

            {instagram && (
                <>
                    <a
                        href={instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fillRule="evenodd"
                                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                                clipRule="evenodd"
                            ></path>
                        </svg>
                    </a>
                    <span className="text-gray-600">/</span>
                </>
            )}

            {youtube && (
                <>
                    <a
                        href={youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fillRule="evenodd"
                                d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </a>
                    {(linkedin || tiktok || zalo) && <span className="text-gray-600">/</span>}
                </>
            )}

            {linkedin && (
                <>
                    <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 00.1.37V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                        </svg>
                    </a>
                    {(tiktok || zalo) && <span className="text-gray-600">/</span>}
                </>
            )}

            {tiktok && (
                <>
                    <a
                        href={tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"></path>
                        </svg>
                    </a>
                    {zalo && <span className="text-gray-600">/</span>}
                </>
            )}

            {zalo && (
                <a
                    href={zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                >
                    <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path d="M12.49 10.272v-.45h1.347v6.322h-1.347v-.464c0-.059-.076-.076-.114-.03l-1.275 1.175a.4.4 0 01-.54.003c-.618-.563-1.234-1.128-1.852-1.692a.136.136 0 01-.038-.093v-5.22h1.347v.45a.07.07 0 00.114.03l1.24-1.14a.4.4 0 01.538-.002l1.24 1.14c.038.046.114.016.114-.03zM9.948 7.39c.371 0 .672.334.672.745s-.3.745-.672.745a.709.709 0 01-.672-.745c0-.411.301-.745.672-.745zm-1.347 2.432h1.347v6.322H8.601V9.823zm8.251-2.455c3.402 0 6.168 2.766 6.168 6.168s-2.766 6.168-6.168 6.168H7.127a6.168 6.168 0 01-6.168-6.168c0-3.247 2.516-5.916 5.715-6.155l.453-.013h10.472zm0-1.347H7.127C3.189 5.669 0 8.858 0 12.796s3.19 7.127 7.127 7.127h9.725c3.938 0 7.127-3.189 7.127-7.127s-3.189-7.127-7.127-7.127zm-3.805 5.635v4.39a.674.674 0 01-.673.673h-3.347a.674.674 0 01-.673-.673v-3.347c0-.371.302-.673.673-.673h3.347c.37 0 .673.302.673.673z" />
                    </svg>
                </a>
            )}
        </div>
    );
};

export default SocialIconsInline;
