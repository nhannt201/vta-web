export const dynamic = 'force-dynamic';

import React from 'react';
import PrivacyPolicyTemplate from '@/components/templates/PrivacyPolicyTemplate';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { getStaticPages } from '@/actions/staticPageActions';
import StaticPageStructuredData from '@/components/seo/StaticPageStructuredData';

// Động metadata để lấy từ Strapi
export async function generateMetadata(): Promise<Metadata> {
  // Lấy cấu hình trang tĩnh từ Strapi
  const staticPagesResponse = await getStaticPages();
  const privacyPolicy = staticPagesResponse.data?.privacyPolicy || {
    title: 'Chính sách quyền riêng tư',
    description: 'Chính sách quyền riêng tư của chúng tôi',
    keywords: 'quyền riêng tư, chính sách, thông tin cá nhân'
  };
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  return {
    title: privacyPolicy.title,
    description: privacyPolicy.description,
    keywords: privacyPolicy.keywords,
    openGraph: {
      title: privacyPolicy.title,
      description: privacyPolicy.description,
      type: 'website',
      url: `${baseUrl}/chinh-sach-quyen-rieng-tu`,
      images: staticPagesResponse.data?.privacyPolicyThumbnail?.url ?
        [{ url: staticPagesResponse.data.privacyPolicyThumbnail.url }] :
        undefined
    },
    alternates: {
      canonical: `${baseUrl}/chinh-sach-quyen-rieng-tu`,
    },
  };
}

const PrivacyPolicyPage = async () => {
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

  const privacyPolicy = staticPagesResponse.data?.privacyPolicy || {
    title: 'Chính sách quyền riêng tư',
    description: 'Chính sách quyền riêng tư của chúng tôi',
    keywords: 'quyền riêng tư, chính sách, thông tin cá nhân', sections: []
  };

  // Create breadcrumbs for privacy policy page
  const breadcrumbs = [
    { name: 'Trang chủ', url: '/', position: 1 },
    { name: 'Chính sách quyền riêng tư', url: '/chinh-sach-quyen-rieng-tu', position: 2 }
  ];

  return (
    <>
      {/* Structured Data for Privacy Policy Page */}
      {siteConfigResponse.data && (
        <StaticPageStructuredData
          siteConfig={siteConfigResponse.data}
          pageTitle={privacyPolicy.title}
          pageDescription={privacyPolicy.description}
          pageUrl="/chinh-sach-quyen-rieng-tu"
          breadcrumbs={breadcrumbs}
        />
      )}
      <LayoutWrapper>
        <PrivacyPolicyTemplate
          contactConfig={contactConfig}
          privacyPolicy={privacyPolicy}
        />
      </LayoutWrapper>
    </>
  );
};

export default PrivacyPolicyPage;
