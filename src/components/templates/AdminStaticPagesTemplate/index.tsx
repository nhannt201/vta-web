'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PrivacyPolicyTemplate, TermsTemplate } from '@/types/staticPage';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { toast } from 'react-hot-toast';
import useAdminStore from '@/store/useAdminStore';
import { canManageStaticPages } from '@/utils/roleUtils';
import TabContainer, { TabItem } from '@/components/molecules/TabContainer';
import { MediaFile } from '@/types/media';
import PrivacyPolicyTab from './tabs/PrivacyPolicyTab';
import TermsTab from './tabs/TermsTab';

interface AdminStaticPagesTemplateProps {
    initialData?: {
        privacyPolicy?: PrivacyPolicyTemplate;
        terms?: TermsTemplate;
        privacyPolicyThumbnail?: MediaFile | null;
        termsThumbnail?: MediaFile | null;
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
    };

    // Danh sách tabs
    const tabs: TabItem[] = [{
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
        // icon: <ScrollText className="h-4 w-4" />,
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
            />
            <TabContainer
                tabs={tabs}
                defaultActiveTab={"privacy-policy"}
            />
        </div>
    );
};

export default AdminStaticPagesTemplate;
