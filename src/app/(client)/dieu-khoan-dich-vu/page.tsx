export const dynamic = 'force-dynamic';

import React from 'react';
import TermsTemplate from '@/components/templates/TermsTemplate';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { getStaticPages } from '@/actions/staticPageActions';
import StaticPageStructuredData from '@/components/seo/StaticPageStructuredData';

// Động metadata để lấy từ Strapi
export async function generateMetadata(): Promise<Metadata> {
  // Lấy cấu hình trang tĩnh từ Strapi
  const staticPagesResponse = await getStaticPages();
  const terms = staticPagesResponse.data?.terms || {
    title: 'Điều khoản dịch vụ',
    description: 'Điều khoản dịch vụ của chúng tôi',
    keywords: 'điều khoản, dịch vụ, quy định'
  };
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  return {
    title: terms.title,
    description: terms.description,
    keywords: terms.keywords,
    openGraph: {
      title: terms.title,
      description: terms.description,
      type: 'website',
      url: `${baseUrl}/dieu-khoan-dich-vu`,
      images: staticPagesResponse.data?.termsThumbnail?.url ?
        [{ url: staticPagesResponse.data.termsThumbnail.url }] :
        undefined
    },
    alternates: {
      canonical: `${baseUrl}/dieu-khoan-dich-vu`,
    },
  };
}

const TermsPage = async () => {
  // Lấy cấu hình liên hệ từ Strapi
  const siteConfigResponse = await getSiteConfig();
  const staticPagesResponse = await getStaticPages();

  const contactConfig = siteConfigResponse.data?.contactConfig || {
    branches: [],
    faqItems: [],
    messengerUrl: "https://m.me/VietnamTicketsGlobal/",
    supportEmail: "info@vietnam-tickets.com",
    mainPhone: "028 3936 2020"
  };

  const terms = staticPagesResponse.data?.terms || {
    title: 'Điều khoản dịch vụ',
    description: 'Điều khoản dịch vụ của chúng tôi',
    keywords: 'điều khoản, dịch vụ, quy định',
    sections: []
  };
  // Create breadcrumbs for terms page
  const breadcrumbs = [
    { name: 'Trang chủ', url: '/', position: 1 },
    { name: 'Điều khoản dịch vụ', url: '/dieu-khoan-dich-vu', position: 2 }
  ];

  return (
    <>
      {/* Structured Data for Terms Page */}
      {siteConfigResponse.data && (
        <StaticPageStructuredData
          siteConfig={siteConfigResponse.data}
          pageTitle={terms.title}
          pageDescription={terms.description}
          pageUrl="/dieu-khoan-dich-vu"
          breadcrumbs={breadcrumbs}
        />
      )}
      <LayoutWrapper>
        <TermsTemplate
          contactConfig={contactConfig}
          terms={terms}
        />
      </LayoutWrapper>
    </>
  );
};

export default TermsPage;
