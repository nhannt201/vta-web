export const dynamic = 'force-dynamic';

import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import NewsTemplate from '@/components/templates/NewsTemplate';
import { Metadata } from 'next';
import { getNewsHomepageData } from '@/actions/newsActions';
import { getStaticPages } from '@/actions/staticPageActions';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { AutoStructuredData } from '@/components/seo';

export async function generateMetadata(): Promise<Metadata> {
  // Get SEO configuration for news page
  const staticPagesData = await getStaticPages();
  const newsPageConfig = staticPagesData.data?.newsPage || {
    title: 'Tin tức du lịch - Vietnam Tickets',
    description:
      'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
    keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
    indexFollow: true,
    postsPerPage: 8,
  };
  const newsPageThumbnail = staticPagesData.data?.newsPageThumbnail;

  // Get base URL from environment variable
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  const canonicalUrl = `${baseUrl}/tin-tuc`;

  // Set robots based on configuration
  const robots = newsPageConfig.indexFollow
    ? { index: true, follow: true }
    : { index: false, follow: false };

  return {
    title: newsPageConfig.title,
    description: newsPageConfig.description,
    keywords: newsPageConfig.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots,
    openGraph: {
      title: newsPageConfig.title,
      description: newsPageConfig.description,
      url: canonicalUrl,
      siteName: 'Vietnam Tickets',
      images: newsPageThumbnail
        ? [{ url: newsPageThumbnail.url }]
        : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: newsPageConfig.title,
      description: newsPageConfig.description,
      images: newsPageThumbnail
        ? [newsPageThumbnail.url]
        : undefined,
    },
  };
}

export default async function NewsPage() {
  try {
    // Get site configuration for structured data
    const siteConfigResponse = await getSiteConfig();
    const siteConfig = siteConfigResponse.data;

    // Get SEO configuration for news page - same as generateMetadata
    const staticPagesData = await getStaticPages();
    const newsPageConfig = staticPagesData.data?.newsPage || {
      title: 'Tin tức du lịch - Vietnam Tickets',
      description:
        'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
      keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
      indexFollow: true,
      postsPerPage: 8,
    };

    // Fetch all news data for homepage with configured posts per page
    const newsData = await getNewsHomepageData(
      newsPageConfig.postsPerPage || 8,
      5
    );

    // Ensure newsData has the required structure even if API returns empty/null data
    const safeNewsData = {
      categories: newsData?.categories || [],
      hotNews: newsData?.hotNews || [],
    };

    // Create breadcrumbs for news page
    const breadcrumbs = [
      { name: 'Trang chủ', url: '/', position: 1 },
      { name: 'Tin tức', url: '/tin-tuc', position: 2 }
    ];

    return (
      <>        {/* Structured Data for News Page */}
        {siteConfig && (
          <AutoStructuredData
            pageType="news-listing"
            siteConfig={siteConfig}
            breadcrumbs={breadcrumbs}
            newsData={safeNewsData}
            pageConfig={newsPageConfig}
          />
        )}
        <LayoutWrapper>
          <NewsTemplate newsData={safeNewsData} />
        </LayoutWrapper>
      </>
    );
  } catch (error) {
    console.error("Error loading news page data:", error);

    // Get site configuration for structured data even in error case
    const siteConfigResponse = await getSiteConfig();
    const siteConfig = siteConfigResponse.data;

    // Get fallback config
    const staticPagesData = await getStaticPages();
    const newsPageConfig = staticPagesData.data?.newsPage || {
      title: 'Tin tức du lịch - Vietnam Tickets',
      description:
        'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
      postsPerPage: 8,
    };

    // Provide empty data structure when there's an error
    const emptyNewsData = {
      categories: [],
      hotNews: [],
    };

    // Create breadcrumbs for news page
    const breadcrumbs = [
      { name: 'Trang chủ', url: '/', position: 1 },
      { name: 'Tin tức', url: '/tin-tuc', position: 2 }
    ];

    return (
      <>        {/* Structured Data for News Page */}
        {siteConfig && (
          <AutoStructuredData
            pageType="news-listing"
            siteConfig={siteConfig}
            breadcrumbs={breadcrumbs}
            newsData={emptyNewsData}
            pageConfig={newsPageConfig}
          />
        )}
        <LayoutWrapper>
          <NewsTemplate newsData={emptyNewsData} />
        </LayoutWrapper>
      </>
    );
  }
}

