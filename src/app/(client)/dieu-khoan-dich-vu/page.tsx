export const dynamic = 'force-dynamic';

import React from 'react';
import TermsTemplate from '@/components/templates/TermsTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Điều khoản dịch vụ',
  description: 'Điều khoản dịch vụ của chúng tôi',
};

const TermsPage = () => {
  return <TermsTemplate />;
};

export default TermsPage;
