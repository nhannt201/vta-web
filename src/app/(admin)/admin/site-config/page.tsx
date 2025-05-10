'use server'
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
