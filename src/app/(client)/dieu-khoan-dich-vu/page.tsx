export const dynamic = 'force-dynamic';

import React from 'react';
import TermsTemplate from '@/components/templates/TermsTemplate';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { getSiteConfig } from '@/actions/siteConfigActions';

export const metadata: Metadata = {
  title: 'Điều khoản dịch vụ',
  description: 'Điều khoản dịch vụ của chúng tôi',
};

const TermsPage = async () => {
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
      <TermsTemplate contactConfig={contactConfig} />
    </LayoutWrapper>
  );
};

export default TermsPage;
