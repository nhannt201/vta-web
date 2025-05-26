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
        homePage: data.homePage || {
            homePageTitle: '', // Optional - falls back to site config
            heroTitle: 'Đặt vé máy bay dễ dàng & nhanh chóng',
            heroDescription: 'Tìm và đặt các chuyến bay giá tốt nhất cho chuyến đi của bạn',
            heroBackgroundImage: null,
            heroTextOpacity: 1,
            trustSectionTitle: 'Đối tác du lịch đáng tin cậy của bạn',
            trustSectionSubtitle: 'Tại sao chọn Vietnam Tickets',
            trustStats: [
                { id: '1', label: 'Khách hàng', count: '150K+' },
                { id: '2', label: 'Điểm đến', count: '500+' },
                { id: '3', label: 'Đối tác hàng không', count: '25+' },
                { id: '4', label: 'Năm kinh nghiệm', count: '15+' }
            ],            // Global Destinations Section Content
            globalDestinationContent: {
                subtitle: 'Khám phá thế giới',
                mainTitle: 'KHÁM PHÁ THẾ GIỚI CÙNG VIETNAM TICKETS',
                description: 'Với hơn 500 điểm đến hấp dẫn trên toàn thế giới, Vietnam Tickets mang đến cho bạn trải nghiệm du lịch tuyệt vời với mức giá không thể tốt hơn.',
                buttonText: 'Đặt vé ngay',
                popularSubtitle: 'Điểm đến phổ biến',
                popularTitle: 'Những điểm đến hấp dẫn'
            },
            // VN Destinations Section Content
            vnDestinationContent: {
                subtitle: 'Điểm đến nổi bật',
                title: 'Khám phá Việt Nam',
                description: 'Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc. Hãy khám phá những điểm đến tuyệt vời nhất tại đây.'
            },
            // Testimonials Section Content
            testimonialsContent: {
                subtitle: 'Đánh giá từ khách hàng',
                title: 'Khách hàng nghĩ gì về chúng tôi?',
                description: 'Khám phá những trải nghiệm thực tế từ hàng nghìn khách hàng đã sử dụng dịch vụ của Vietnam Tickets. Chúng tôi tự hào mang đến dịch vụ đặt vé và hỗ trợ du lịch tốt nhất cho mọi hành trình của bạn.',
                statsTitle: 'Đánh giá xuất sắc',
                statsSubtitle: 'Trên 95% khách hàng hài lòng',
                rating: 4.9,
                ratingText: '4.9/5'
            }
        },
        privacyPolicyThumbnail: data.privacyPolicyThumbnail,
        termsThumbnail: data.termsThumbnail,
        flightPageThumbnail: data.flightPageThumbnail,
        newsPageThumbnail: data.newsPageThumbnail,
        searchPageThumbnail: data.searchPageThumbnail,
        heroImage: data.heroImage // Ảnh nền Hero Section
    };

    return (
        <AdminTemplate>
            <AdminStaticPagesTemplate
                initialData={configData}
            />
        </AdminTemplate>
    );
}
