export const dynamic = 'force-dynamic';

import React from 'react';
import { redirect } from 'next/navigation';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminSiteConfigTemplate from '@/components/templates/AdminSiteConfigTemplate';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageSiteConfig } from '@/utils/roleUtils';

export default async function SiteConfigPage() {
    // Kiểm tra quyền admin từ server
    const user = await getCurrentUser();

    // Nếu không có quyền, redirect về trang admin
    if (!user || !canManageSiteConfig(user)) {
        redirect('/admin');
    }

    // Lấy cấu hình trang web từ server
    const siteConfigData = await getSiteConfig();
    const data = siteConfigData.data || {};

    // Make sure footerConfig has a columns array with proper initialization
    const footerConfig = data.footerConfig || {
        description: 'Việt Nam Tickets là đơn vị hàng đầu trong lĩnh vực cung cấp vé máy bay, khách sạn và tour du lịch tại Việt Nam.',
        companyName: 'CÔNG TY CỔ PHẦN VIỆT NAM TICKETS',
        columns: [],
        showPaymentPartners: true,
        showSocialIcons: true
    };

    // Ensure columns is always an array
    if (!footerConfig.columns) {
        footerConfig.columns = [];
    }

    // Chuẩn bị dữ liệu để truyền xuống AdminSiteConfigTemplate
    const configData = {
        robotsContent: data.robots || '',
        seoConfig: data.seoConfig || {},
        contactConfig: data.contactConfig || {
            branches: [],
            faqItems: [],
            messengerUrl: '',
            supportEmail: '',
            mainPhone: ''
        }, footerConfig: footerConfig,
        headerConfig: data.headerConfig || {
            customNavItems: [],
            showDefaultItems: true,
            defaultItemTitles: {}
        }, analyticsConfig: data.analyticsConfig || {
            googleTagManagerId: '',
            googleAnalyticsId: '',
            googleSiteVerification: '',
            enableGoogleTagManager: false,
            enableGoogleAnalytics: false,
            enableDebugMode: false,
            customEvents: true,
            enableConversion: false,
            enableEcommerce: false
        },
        thumbnail: data.thumbnail
    };

    return (
        <AdminTemplate>
            <AdminSiteConfigTemplate
                initialData={configData}
            />
        </AdminTemplate>
    );
}
