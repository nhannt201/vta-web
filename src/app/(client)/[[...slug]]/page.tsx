'use server';
import { Metadata } from 'next';
import HomePageTemplate from '@/components/templates/HomeTemplate';
import { notFound } from 'next/navigation';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { Suspense } from 'react';
import AppLoading from '../loading';
import {
  getNewsArticleBySlug,
  getNewsHomepageData,
} from '@/actions/newsActions';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { getStaticPages } from '@/actions/staticPageActions';
import { siteConfig } from '@/config/site';
import NewsDetailTemplate from '@/components/templates/NewsDetailTemplate';
import { getNewsDetailPageData } from '@/actions/newsDetailActions';
import TipTapView from '@/components/molecules/TipTapEditor/TipTapView';
import _startsWith from 'lodash/startsWith';
import DynamicPageStructuredData from '@/components/seo/DynamicPageStructuredData';

type Props = {
  params: Promise<{
    slug?: string[];
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  // Check for system paths
  if (slug && slug.length > 0) {
    const slugPath = slug.join('/');
    if (slugPath.startsWith('.well-known/') ||
      slugPath.includes('chrome.devtools') ||
      slugPath.startsWith('sitemap') ||
      slugPath.endsWith('.xml') ||
      _startsWith(slugPath, '_next/')) {
      return {}; // Return empty metadata for system paths and sitemap requests
    }
  }
  // If no slug or homepage - sử dụng thông tin SEO từ home page config
  if (!slug || slug.length === 0) {
    // Lấy cấu hình site từ Strapi
    const response = await getSiteConfig();    // Lấy cấu hình home page từ static pages
    const staticPagesResponse = await getStaticPages();
    const homePageConfig = staticPagesResponse.data?.homePage;
    const seoData = {
      siteName: response.data?.seoConfig?.siteName || siteConfig.name,
      siteDescription: response.data?.seoConfig?.siteDescription || siteConfig.description,
      siteKeywords: response.data?.seoConfig?.siteKeywords || 'đặt vé máy bay,vietnam tickets,vé máy bay giá rẻ',
    };

    // Ưu tiên homePageTitle, rồi mới đến siteConfig title
    const pageTitle = homePageConfig?.homePageTitle || response.data?.seoConfig?.siteName || siteConfig.name;

    return {
      title: pageTitle,
      description: seoData.siteDescription,
      keywords: seoData.siteKeywords?.split(',').map(k => k.trim()), openGraph: {
        title: pageTitle,
        description: seoData.siteDescription,
        locale: 'vi_VN',
        type: 'website',
        url: baseUrl, // Add the homepage URL for OpenGraph
        images: response.data?.thumbnail ? [
          {
            url: response.data.thumbnail.url,
            width: response.data.thumbnail.width || 1200,
            height: response.data.thumbnail.height || 630,
            alt: seoData.siteName || 'Vietnam Tickets'
          }
        ] : undefined
      },
      alternates: {
        canonical: baseUrl, // Add the canonical URL for homepage
      },
    };
  }

  // Convert slug array to string path
  const slugPath = slug.join('/');
  try {
    // Try to get the news article by slug
    const response = await getNewsArticleBySlug(slugPath);

    // If no response or no data, return empty metadata
    if (!response || !response.data) {
      return {};
    }

    const newsItem = response.data;

    // Prepare images for OpenGraph
    const ogImages = [];
    if (newsItem.image) {
      // Add original image first
      ogImages.push({
        url: newsItem.image.url,
        width: newsItem.image.width ?? undefined,
        height: newsItem.image.height ?? undefined,
        alt: newsItem.image.alternativeText || newsItem.title,
      });

      // Add available formatted images
      if (newsItem.image.formats) {
        // Add thumbnail if available
        if (newsItem.image.formats.thumbnail) {
          ogImages.push({
            url: newsItem.image.formats.thumbnail.url,
            width: newsItem.image.formats.thumbnail.width ?? undefined,
            height: newsItem.image.formats.thumbnail.height ?? undefined,
            alt: newsItem.image.alternativeText || newsItem.title,
          });
        }

        // Add medium format if available (good for social sharing)
        if (newsItem.image.formats.medium) {
          ogImages.push({
            url: newsItem.image.formats.medium.url,
            width: newsItem.image.formats.medium.width ?? undefined,
            height: newsItem.image.formats.medium.height ?? undefined,
            alt: newsItem.image.alternativeText || newsItem.title,
          });
        }
      }
    }

    // Prepare tags for keywords
    const keywords = newsItem.tags?.map(tag => tag.name).join(', ');

    return {
      title: `${newsItem.title}`,
      description: newsItem.excerpt,
      keywords: keywords || undefined,

      // OpenGraph metadata for social sharing
      openGraph: {
        title: newsItem.title,
        description: newsItem.excerpt,
        locale: 'vi_VN',
        type: 'article',
        images: ogImages.length > 0 ? ogImages : undefined,
        publishedTime: newsItem.publishedAt || undefined,
        modifiedTime: newsItem.updatedAt,
        section: newsItem.category?.name,
        tags: newsItem.tags?.map(tag => tag.name),
        url: `${baseUrl}/${newsItem.slug}`,
      },

      // Twitter card metadata
      twitter: newsItem.image
        ? {
          card: 'summary_large_image',
          title: newsItem.title,
          description: newsItem.excerpt,
          images: [newsItem.image.url],
        }
        : undefined,

      // Additional metadata
      authors: [{ name: 'Vietnam Tickets' }],
      category: newsItem.category?.name,
      alternates: {
        canonical: `${baseUrl}/${newsItem.slug}`,
      },
    };
  } catch {
    // If not found, return basic metadata
    return {
      title: 'Không tìm thấy trang',
      description: 'Không tìm thấy nội dung bạn đang tìm kiếm.',
      openGraph: {
        title: 'Không tìm thấy trang',
        description: 'Không tìm thấy nội dung bạn đang tìm kiếm.',
        locale: 'vi_VN',
        type: 'website',
      },
    };
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  // If no slug or empty slug, show homepage
  if (!slug || slug.length === 0) {
    // Tải dữ liệu tin tức cho trang chủ
    const newsData = await getNewsHomepageData(4, 8);

    // Lấy cấu hình liên hệ từ Strapi
    const siteConfigResponse = await getSiteConfig();
    const siteConfig = siteConfigResponse.data;
    const contactConfig = siteConfigResponse.data?.contactConfig || {
      branches: [],
      faqItems: [],
      messengerUrl: "https://m.me/VietnamTicketsGlobal/",
      supportEmail: "info@vietnam-tickets.com",
      mainPhone: "028 3936 2020"
    };    // Lấy cấu hình trang chủ từ static pages
    const staticPagesResponse = await getStaticPages();
    const homePageConfig = staticPagesResponse.data?.homePage || {
      homePageTitle: '', // Optional - falls back to site config
      heroTitle: 'Đặt vé máy bay dễ dàng & nhanh chóng',
      heroDescription: 'Tìm và đặt các chuyến bay giá tốt nhất cho chuyến đi của bạn',
      heroBackgroundImage: null,
      heroTextOpacity: 1,
      trustSectionTitle: 'Đối tác du lịch đáng tin cậy của bạn',
      trustSectionSubtitle: 'Tại sao chọn Vietnam Tickets',
      trustStats: [
        { id: '1', label: 'Khách hàng', count: '150K+' },
        { id: '2', label: 'Điểm đến', count: '500+' },
        { id: '3', label: 'Đối tác hàng không', count: '25+' },
        { id: '4', label: 'Năm kinh nghiệm', count: '15+' }
      ]
    }; const heroImage = staticPagesResponse.data?.heroImage || null; // Ảnh nền Hero Section

    return (
      <>
        {/* Structured Data for Homepage */}
        {siteConfig && (
          <DynamicPageStructuredData
            siteConfig={siteConfig}
            pageType="homepage"
          />
        )}
        <HomePageTemplate
          newsData={newsData}
          contactConfig={contactConfig}
          homePageConfig={homePageConfig}
          heroImage={heroImage}
        />
      </>
    );
  }
  // Convert slug array to string path
  const slugPath = slug.join('/');

  // Ignore system paths like Chrome DevTools requests or sitemap requests
  if (slugPath.startsWith('.well-known/') ||
    slugPath.includes('chrome.devtools') ||
    slugPath.startsWith('sitemap') ||
    slugPath.endsWith('.xml') ||
    slugPath.endsWith('_next/')) {
    // Return empty fragment for system paths and sitemap requests
    return <></>;
  }
  try {
    // Try to get the news article by slug
    const response = await getNewsArticleBySlug(slugPath);

    // If no response or no data, return 404
    if (!response || !response.data) {
      notFound();
    }

    const newsItem = response.data;
    const relatedArticles = response.related || [];
    const prevArticle = response.prevArticle || null;
    const nextArticle = response.nextArticle || null;// Get additional data for the page
    const additionalData = await getNewsDetailPageData(newsItem);

    // Get site config for structured data
    const siteConfigResponse = await getSiteConfig();
    const siteConfig = siteConfigResponse.data;

    // Create breadcrumbs for news detail
    const breadcrumbs = [
      { name: 'Trang chủ', url: '/', position: 1 },
      { name: 'Tin tức', url: '/tin-tuc', position: 2 },
      { name: newsItem.title, url: `/${newsItem.slug}`, position: 3 }
    ];

    return (
      <Suspense fallback={<AppLoading />}>
        {/* Structured Data for News Detail */}
        {siteConfig && (
          <DynamicPageStructuredData
            siteConfig={siteConfig}
            pageType="newsDetail"
            newsItem={newsItem}
            breadcrumbs={breadcrumbs}
          />
        )}
        <LayoutWrapper>
          <NewsDetailTemplate
            article={newsItem}
            relatedArticles={relatedArticles}
            prevArticle={prevArticle}
            nextArticle={nextArticle}
            recentArticles={additionalData.recentArticles}
            categories={additionalData.categories}
            sameCategoryArticles={additionalData.sameCategoryArticles}
          >
            <TipTapView content={newsItem.content} />
          </NewsDetailTemplate>
        </LayoutWrapper>
      </Suspense>
    );
  } catch (error) {
    console.error('Error fetching content:', error);
    notFound();
  }
}
