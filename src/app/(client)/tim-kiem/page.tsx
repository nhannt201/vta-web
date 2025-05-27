export const dynamic = 'force-dynamic';

import React from 'react';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import nextDynamic from 'next/dynamic';
import { getStaticPages } from '@/actions/staticPageActions';
import { getSiteConfig } from '@/actions/siteConfigActions';
import SearchPageStructuredData from '@/components/seo/SearchPageStructuredData';

const SearchTemplate = nextDynamic(
  () => import('@/components/templates/SearchTemplate'),
);

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export const generateMetadata = async ({
  searchParams,
}: Props): Promise<Metadata> => {
  const query = (await searchParams).q || '';

  // Get SEO configuration for search page
  const staticPagesData = await getStaticPages();
  const searchPageConfig = staticPagesData.data?.searchPage || {
    title: 'Tìm kiếm - Vietnam Tickets',
    description:
      'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
    keywords: 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
    indexFollow: false,
    searchResultText: 'Kết quả tìm kiếm cho "[keyword]"',
  };
  const searchPageThumbnail = staticPagesData.data?.searchPageThumbnail;

  // Get base URL from environment variable
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  const canonicalUrl = `${baseUrl}/tim-kiem${query ? `?q=${encodeURIComponent(query)}` : ''
    }`;

  // Tạo title tùy chỉnh nếu có từ khóa tìm kiếm
  let title = searchPageConfig.title;
  if (query) {
    // Lấy văn bản kết quả tìm kiếm từ cấu hình
    const searchResultText =
      searchPageConfig.searchResultText ||
      'Kết quả tìm kiếm cho "[keyword]"';

    // Nếu searchResultText có chứa "[keyword]", thay thế nó với từ khóa tìm kiếm
    if (searchResultText.includes('[keyword]')) {
      const customSearchText = searchResultText.replace(/\[keyword\]/gi, query);

      // Nếu title có chứa "[keyword]", thay thế nó với từ khóa tìm kiếm
      if (title.includes('[keyword]')) {
        title = title.replace(/\[keyword\]/gi, query);
      } else {
        // Nếu title không có placeholder, kết hợp customSearchText với title
        title = `${customSearchText} - ${title}`;
      }
    } else {
      // Nếu searchResultText không có placeholder, sử dụng trực tiếp
      if (title.includes('[keyword]')) {
        title = title.replace(/\[keyword\]/gi, query);
      } else {
        title = `${searchResultText} "${query}" - ${title}`;
      }
    }
  }

  // Tạo description tùy chỉnh nếu có từ khóa tìm kiếm
  let description = searchPageConfig.description;
  if (query && description.includes('[keyword]')) {
    description = description.replace(/\[keyword\]/gi, query);
  } else if (query) {
    // Sử dụng searchResultText nếu có cho description
    const searchResultText = searchPageConfig.searchResultText || 'Kết quả tìm kiếm cho "[keyword]"';
    if (searchResultText.includes('[keyword]')) {
      description = `${searchResultText.replace(/\[keyword\]/gi, query)} tại Vietnam Tickets`;
    } else {
      description = `${searchResultText} "${query}" tại Vietnam Tickets`;
    }
  }

  // Set robots based on configuration
  const robots = searchPageConfig.indexFollow
    ? { index: true, follow: true }
    : { index: false, follow: false };

  return {
    title,
    description,
    keywords: searchPageConfig.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Vietnam Tickets',
      images: searchPageThumbnail
        ? [{ url: searchPageThumbnail.url }]
        : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: searchPageThumbnail
        ? [searchPageThumbnail.url]
        : undefined,
    },
  };
};

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.q || '';

  // Get site config and search page config for structured data
  const siteConfigResponse = await getSiteConfig();
  const siteConfig = siteConfigResponse.data;

  // Create breadcrumbs for search page
  const breadcrumbs = [
    { name: 'Trang chủ', url: '/', position: 1 },
    { name: 'Tìm kiếm', url: '/tim-kiem', position: 2 }
  ];

  return (
    <>
      {/* Structured Data for Search Page */}
      {siteConfig && (
        <SearchPageStructuredData
          siteConfig={siteConfig}
          breadcrumbs={breadcrumbs}
        />
      )}
      <LayoutWrapper>
        <SearchTemplate query={query} />
      </LayoutWrapper>
    </>
  );
}
