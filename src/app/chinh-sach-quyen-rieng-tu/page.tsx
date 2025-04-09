
import React from 'react';
import PrivacyPolicyTemplate from '@/components/templates/PrivacyPolicyTemplate';
import { siteConfig } from '@/config/site';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: `Chính sách quyền riêng tư`,
    description: 'Chính sách quyền riêng tư của chúng tôi',
    keywords: 'quyền riêng tư, chính sách, thông tin cá nhân',
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyTemplate />;
};

