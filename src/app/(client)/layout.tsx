import { Inter } from 'next/font/google';
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import Footer from '@/components/organisms/Footer';
import '@/styles/globals.css';
import { Suspense, lazy } from 'react';
import Header from '@/components/organisms/Header';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { SeoConfig } from '@/types/siteConfig';

const LazyFixedActionButtons = lazy(
  () => import('@/components/atoms/FixedActionButtons'),
);

const inter = Inter({ subsets: ['latin'] });

export async function generateMetadata(): Promise<Metadata> {
  try {
    // Get site configuration from Strapi
    const response = await getSiteConfig();
    const seoData = response.data?.seoConfig as SeoConfig || {
      siteName: siteConfig.name,
      siteTitle: siteConfig.name,
      siteDescription: siteConfig.description,
      siteKeywords: 'đặt vé máy bay,đặt phòng khách sạn,tour du lịch,vietnam tickets,vé máy bay giá rẻ',
      siteUrl: '',
      siteAuthor: 'VietName Tickets Team',
      siteLocale: 'vi-VN'
    };

    return {
      title: {
        default: seoData.siteName || siteConfig.name,
        template: `%s | ${seoData.siteName || siteConfig.name}`,
      },
      description: seoData.siteDescription || siteConfig.description,
      keywords: seoData.siteKeywords ? seoData.siteKeywords.split(',').map((k: string) => k.trim()) : [
        'đặt vé máy bay',
        'đặt phòng khách sạn',
        'tour du lịch',
        'vietnam tickets',
        'vé máy bay giá rẻ',
      ],
      authors: [{ name: seoData.siteAuthor || 'VietName Tickets Team' }],
      openGraph: {
        type: 'website',
        title: seoData.siteTitle || siteConfig.name,
        description: seoData.siteDescription || siteConfig.description,
        url: seoData.siteUrl || 'https://vietnamtickets.vn',
        siteName: seoData.siteName || siteConfig.name,
        locale: seoData.siteLocale || 'vi_VN',
        images: [
          {
            url: seoData.socialImage?.url || '/images/vietnam-tickets-logo.png',
            width: seoData.socialImage?.width || 1200,
            height: seoData.socialImage?.height || 630,
            alt: seoData.socialImage?.alt || 'Vietnam Tickets',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: seoData.siteTitle || siteConfig.name,
        description: seoData.siteDescription || siteConfig.description,
        images: [seoData.socialImage?.url || '/images/vietnam-tickets-logo.png'],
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
  } catch (error) {
    console.error('Error loading SEO configuration:', error);

    // Fallback to static config
    return {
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
        url: 'https://vietnamtickets.vn',
        title: 'VietNam Tickets - Đặt vé máy bay, tour và khách sạn',
        description: 'Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.',
        siteName: 'VietNam Tickets',
        images: [
          {
            url: '/images/vietnam-tickets-logo.png',
            width: 1200,
            height: 630,
            alt: 'Vietnam Tickets',
          },
        ],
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
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="antialiased suppressHydrationWarning">
        <QueryProvider>
          <Header />
          <main className={inter.className}>{children}</main>
          <Suspense>
            <Footer />
          </Suspense>
          <Suspense>
            <LazyFixedActionButtons />
          </Suspense>
        </QueryProvider>
      </body>
    </html>
  );
}
