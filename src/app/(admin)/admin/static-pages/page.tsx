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
        flightPage: data.flightPage || {
            title: 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
            description: 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
            keywords: 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
            indexFollow: true,
            defaultOrigin: 'HAN',
            defaultDestination: 'SGN'
        },
        newsPage: data.newsPage || {
            title: 'Tin tức du lịch - Vietnam Tickets',
            description: 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
            keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
            indexFollow: true,
            postsPerPage: 8
        },
        searchPage: data.searchPage || {
            title: 'Tìm kiếm - Vietnam Tickets',
            description: 'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
            keywords: 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
            indexFollow: false
        },
        privacyPolicyThumbnail: data.privacyPolicyThumbnail,
        termsThumbnail: data.termsThumbnail,
        flightPageThumbnail: data.flightPageThumbnail,
        newsPageThumbnail: data.newsPageThumbnail,
        searchPageThumbnail: data.searchPageThumbnail
    };

    return (
        <AdminTemplate>
            <AdminStaticPagesTemplate
                initialData={configData}
            />
        </AdminTemplate>
    );
}
