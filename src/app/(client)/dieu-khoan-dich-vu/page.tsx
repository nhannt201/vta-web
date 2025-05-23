export const dynamic = 'force-dynamic';

import React from 'react';
import TermsTemplate from '@/components/templates/TermsTemplate';
import { Metadata } from 'next';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';

export const metadata: Metadata = {
  title: 'Điều khoản dịch vụ',
  description: 'Điều khoản dịch vụ của chúng tôi',
};

const TermsPage = () => {
  return <LayoutWrapper><TermsTemplate /></LayoutWrapper>;
};

export default TermsPage;
