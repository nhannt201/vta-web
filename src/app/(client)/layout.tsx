'use server';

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
import { getOptimizedImageFormats, getSocialImages } from '@/utils/seoUtils';

const LazyFixedActionButtons = lazy(
  () => import('@/components/atoms/FixedActionButtons'),
);

const inter = Inter({ subsets: ['latin'] });

export async function generateMetadata(): Promise<Metadata> {
  try {
    // Get site configuration from Strapi with thumbnail populated
    const response = await getSiteConfig();    // Get SEO data or use defaults
    const seoData = response.data?.seoConfig as SeoConfig || {
      siteName: siteConfig.name,
      siteDescription: siteConfig.description,
      siteKeywords: 'đặt vé máy bay,đặt phòng khách sạn,tour du lịch,vietnam tickets,vé máy bay giá rẻ',
      siteUrl: '',
      siteAuthor: 'VietName Tickets Team',
      useTitleTemplate: true,
      titleTemplate: `%s | ${siteConfig.name}`,
      allowIndexing: true // Mặc định cho phép đánh index
    };

    // Đảm bảo title luôn có template khi sử dụng object, hoặc là string đơn giản
    const titleConfig = seoData.useTitleTemplate
      ? {
        default: seoData.siteName || siteConfig.name,
        template: seoData.titleTemplate || `%s | ${seoData.siteName || siteConfig.name}`,
      }
      : seoData.siteName || siteConfig.name;  // String đơn giản nếu không dùng template

    return {
      title: titleConfig,
      description: seoData.siteDescription || siteConfig.description,
      keywords: seoData.siteKeywords ? seoData.siteKeywords.split(',').map((k: string) => k.trim()) : [
        'đặt vé máy bay',
        'đặt phòng khách sạn',
        'tour du lịch',
        'vietnam tickets',
        'vé máy bay giá rẻ',
      ],
      authors: [{ name: seoData.siteAuthor || 'VietName Tickets Team' }],
      // Thêm robots meta tag dựa trên cài đặt allowIndexing
      robots: {
        index: seoData.allowIndexing !== false,
        follow: seoData.allowIndexing !== false,
        googleBot: {
          index: seoData.allowIndexing !== false,
          follow: seoData.allowIndexing !== false,
        }
      },

      // MetadataBase for absolute URLs
      metadataBase: seoData.siteUrl ? new URL(seoData.siteUrl) : undefined, openGraph: {
        type: 'website', // Next.js only accepts specific values for OG type
        title: seoData.siteName || siteConfig.name,
        description: seoData.siteDescription || siteConfig.description,
        url: seoData.siteUrl || 'https://vietnamtickets.vn',
        siteName: seoData.siteName || siteConfig.name,
        locale: 'vi_VN', // Mặc định luôn là tiếng Việt
        images: getOptimizedImageFormats(response.data?.thumbnail),
      }, twitter: {
        card: 'summary_large_image',
        title: seoData.siteName || siteConfig.name,
        description: seoData.siteDescription || siteConfig.description,
        images: getSocialImages(response.data?.thumbnail),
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
    console.error('Error generating metadata:', error);

    // Fallback to static config
    return {
      title: siteConfig.name,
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {  // Fetch site configuration for footer, contact, and header
  const siteConfigResponse = await getSiteConfig();
  const footerConfig = siteConfigResponse.data?.footerConfig;
  const contactConfig = siteConfigResponse.data?.contactConfig;
  const headerConfig = siteConfigResponse.data?.headerConfig;

  return (
    <html lang="vi" className="scroll-smooth">
      <body className="antialiased suppressHydrationWarning">
        <QueryProvider>
          <Header headerConfig={headerConfig} />
          <main className={inter.className}>{children}</main>
          <Suspense>
            <Footer footerConfig={footerConfig} contactConfig={contactConfig} />
          </Suspense>
          <Suspense>
            {contactConfig?.showFixedActionButtons !== false && (
              <LazyFixedActionButtons contactConfig={contactConfig} />
            )}
          </Suspense>
        </QueryProvider>
      </body>
    </html>
  );
}
