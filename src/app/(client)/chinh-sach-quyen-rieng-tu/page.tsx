export const dynamic = 'force-dynamic';

import React from 'react';
import PrivacyPolicyTemplate from '@/components/templates/PrivacyPolicyTemplate';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { getSiteConfig } from '@/actions/siteConfigActions';

export const metadata: Metadata = {
  title: `Chính sách quyền riêng tư`,
  description: 'Chính sách quyền riêng tư của chúng tôi',
  keywords: 'quyền riêng tư, chính sách, thông tin cá nhân',
};

const PrivacyPolicyPage = async () => {
  // Lấy cấu hình liên hệ từ Strapi
  const siteConfigResponse = await getSiteConfig();
  const contactConfig = siteConfigResponse.data?.contactConfig || {
    branches: [],
    faqItems: [],
    messengerUrl: "https://m.me/VietnamTicketsGlobal/",
    supportEmail: "info@vietnam-tickets.com",
    mainPhone: "028 3936 2020"
  };

  return (
    <LayoutWrapper>
      <PrivacyPolicyTemplate contactConfig={contactConfig} />
    </LayoutWrapper>
  );
};

export default PrivacyPolicyPage;
