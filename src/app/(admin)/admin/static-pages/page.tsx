export const dynamic = 'force-dynamic';

import React from 'react';
import { redirect } from 'next/navigation';
import AdminTemplate from '@/components/templates/AdminTemplate';
import AdminStaticPagesTemplate from '@/components/templates/AdminStaticPagesTemplate';
import { getStaticPages } from '@/actions/staticPageActions';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageStaticPages } from '@/utils/roleUtils';

export default async function StaticPagesConfigPage() {
    // Kiểm tra quyền admin từ server
    const user = await getCurrentUser();

    // Nếu không có quyền, redirect về trang admin
    if (!user || !canManageStaticPages(user)) {
        redirect('/admin');
    }

    // Lấy cấu hình trang tĩnh từ server
    const staticPagesData = await getStaticPages();
    const data = staticPagesData.data || {};

    // Chuẩn bị dữ liệu để truyền xuống AdminStaticPagesTemplate
    const configData = {
        privacyPolicy: data.privacyPolicy || {
            title: 'Chính sách quyền riêng tư',
            description: 'Chính sách quyền riêng tư của chúng tôi',
            keywords: 'quyền riêng tư, chính sách, thông tin cá nhân',
            sections: []
        },
        terms: data.terms || {
            title: 'Điều khoản dịch vụ',
            description: 'Điều khoản dịch vụ của chúng tôi',
            keywords: 'điều khoản, dịch vụ, quy định',
            sections: []
        },
        privacyPolicyThumbnail: data.privacyPolicyThumbnail,
        termsThumbnail: data.termsThumbnail
    };

    return (
        <AdminTemplate>
            <AdminStaticPagesTemplate
                initialData={configData}
            />
        </AdminTemplate>
    );
}
