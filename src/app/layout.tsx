import { Inter } from 'next/font/google';
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import Footer from '@/components/organisms/Footer';
import '@/styles/globals.css';
import { Suspense, lazy } from 'react';
import HeaderSkeleton from '@/components/organisms/Header/HeaderSkeleton';

const LazyFixedActionButtons = lazy(() => import('@/components/atoms/FixedActionButtons'));
const LazyHeader = lazy(() => import('@/components/organisms/Header'));


const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: {
        default: siteConfig.name,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [
        'đặt vé máy bay',
        'đặt phòng khách sạn',
        'tour du lịch',
        'vietnam tickets',
        'vé máy bay giá rẻ',
    ],
    authors: [{ name: 'VietName Tickets Team' }],
    openGraph: {
        type: 'website',
        locale: 'vi_VN',
        url: 'https://vietnametickets.com',
        title: 'VietName Tickets - Đặt vé máy bay, tour và khách sạn',
        description: 'Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.',
        siteName: 'VietName Tickets',
        images: [{
            url: 'https://picsum.photos/1200/630?random=1',
            width: 1200,
            height: 630,
        }],
    },
    icons: {
        icon: [
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        shortcut: '/favicon.ico',
        apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body className="antialiased suppressHydrationWarning">
                <Suspense fallback={<HeaderSkeleton />}>
                    <LazyHeader />
                </Suspense>
                <main className={inter.className}>
                    {children}
                </main>
                <Suspense><Footer /></Suspense>
                <Suspense><LazyFixedActionButtons /></Suspense>
            </body>
        </html>
    );
}