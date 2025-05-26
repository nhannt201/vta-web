'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PrivacyPolicyTemplate, TermsTemplate, FlightPageSeoConfig, NewsPageSeoConfig, SearchPageSeoConfig, HomePageSeoConfig } from '@/types/staticPage';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { toast } from 'react-hot-toast';
import useAdminStore from '@/store/useAdminStore';
import { canManageStaticPages } from '@/utils/roleUtils';
import TabContainer, { TabItem } from '@/components/molecules/TabContainer';
import { MediaFile } from '@/types/media';
import PrivacyPolicyTab from './tabs/PrivacyPolicyTab';
import TermsTab from './tabs/TermsTab';
import FlightPageTab from './tabs/FlightPageTab';
import NewsPageTab from './tabs/NewsPageTab';
import SearchPageTab from './tabs/SearchPageTab';
import HomePageTab from './tabs/HomePageTab';

interface AdminStaticPagesTemplateProps {
    initialData?: {
        privacyPolicy?: PrivacyPolicyTemplate;
        terms?: TermsTemplate;
        flightPage?: FlightPageSeoConfig;
        newsPage?: NewsPageSeoConfig;
        searchPage?: SearchPageSeoConfig;
        homePage?: HomePageSeoConfig;
        privacyPolicyThumbnail?: MediaFile | null;
        termsThumbnail?: MediaFile | null;
        flightPageThumbnail?: MediaFile | null;
        newsPageThumbnail?: MediaFile | null;
        searchPageThumbnail?: MediaFile | null;
        heroImage?: MediaFile | null; // Ảnh nền Hero Section (thay vì homePageThumbnail)
    };
}

const AdminStaticPagesTemplate: React.FC<AdminStaticPagesTemplateProps> = ({
    initialData
}) => {
    const router = useRouter();
    const { user } = useAdminStore();
    // Kiểm tra quyền quản lý trang tĩnh
    useEffect(() => {
        if (user && !canManageStaticPages(user)) {
            toast.error('Bạn không có quyền quản lý trang tĩnh');
            router.push('/admin');
        }
    }, [user, router]);


    // Callback khi cập nhật thành công
    const handleUpdateSuccess = () => {
        // Refresh dữ liệu nếu cần
    };    // Danh sách tabs
    const tabs: TabItem[] = [{
        id: 'home-page',
        label: 'Trang chủ',
        content: (<HomePageTab
            initialData={{
                homePage: (initialData?.homePage && Object.keys(initialData.homePage).length > 0)
                    ? initialData.homePage
                    : {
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
                        ]
                    },
                heroImage: initialData?.heroImage
            }}
            onUpdateSuccess={handleUpdateSuccess}
        />
        )
    },
    {
        id: 'flight-page',
        label: 'Trang vé máy bay',
        content: (
            <FlightPageTab
                initialData={{
                    flightPage: initialData?.flightPage || {
                        title: 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
                        description: 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
                        keywords: 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
                        indexFollow: true,
                        defaultOrigin: 'HAN',
                        defaultDestination: 'SGN'
                    },
                    flightPageThumbnail: initialData?.flightPageThumbnail
                }}
                onUpdateSuccess={handleUpdateSuccess}
            />
        )
    },
    {
        id: 'news-page',
        label: 'Trang tin tức',
        content: (
            <NewsPageTab
                initialData={{
                    newsPage: initialData?.newsPage || {
                        title: 'Tin tức du lịch - Vietnam Tickets',
                        description: 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
                        keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
                        indexFollow: true,
                        postsPerPage: 8
                    },
                    newsPageThumbnail: initialData?.newsPageThumbnail
                }}
                onUpdateSuccess={handleUpdateSuccess}
            />
        )
    },
    {
        id: 'search-page',
        label: 'Trang tìm kiếm',
        content: (
            <SearchPageTab
                initialData={{
                    searchPage: initialData?.searchPage || {
                        title: 'Tìm kiếm - Vietnam Tickets',
                        description: 'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
                        keywords: 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
                        indexFollow: false
                    },
                    searchPageThumbnail: initialData?.searchPageThumbnail
                }}
                onUpdateSuccess={handleUpdateSuccess}
            />
        )
    },
    {
        id: 'privacy-policy',
        label: 'Chính sách quyền riêng tư',
        content: (
            <PrivacyPolicyTab
                initialData={{
                    privacyPolicy: initialData?.privacyPolicy || {
                        title: '',
                        description: '',
                        keywords: '',
                        sections: []
                    },
                    privacyPolicyThumbnail: initialData?.privacyPolicyThumbnail
                }}
                onUpdateSuccess={handleUpdateSuccess}
            />
        )
    },
    {
        id: 'terms',
        label: 'Điều khoản dịch vụ',
        content: (
            <TermsTab
                initialData={{
                    terms: initialData?.terms || {
                        title: '',
                        description: '',
                        keywords: '',
                        sections: []
                    },
                    termsThumbnail: initialData?.termsThumbnail
                }}
                onUpdateSuccess={handleUpdateSuccess}
            />
        )
    }
    ];

    return (
        <div className="space-y-6">
            <AdminPageHeader
                title="Quản lý trang tĩnh"
            />            <TabContainer
                tabs={tabs}
                defaultActiveTab={"home-page"}
            />
        </div>
    );
};

export default AdminStaticPagesTemplate;
