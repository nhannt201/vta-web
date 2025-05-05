'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { SiteConfig, SeoConfig } from '@/types/siteConfig';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { toast } from 'react-hot-toast';
import useAdminStore from '@/store/useAdminStore';
import { canManageSiteConfig } from '@/utils/roleUtils';
import TabContainer, { TabItem } from '@/components/molecules/TabContainer';
import RobotsTab from './tabs/RobotsTab';
import SeoTab from './tabs/SeoTab';
import { FileTextIcon, Globe } from 'lucide-react';

const AdminSiteConfigTemplate: React.FC = () => {
    const router = useRouter();
    const { user } = useAdminStore();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    // Site configuration state
    const [robotsContent, setRobotsContent] = useState('');
    const [siteConfig, setSiteConfig] = useState({
        siteName: '',
        siteDescription: '',
        siteKeywords: '',
        siteUrl: '',
        siteAuthor: '',
        useTitleTemplate: true,
        titleTemplate: '%s | Vietnam Tickets',
        allowIndexing: true,
        thumbnailUrl: '',
        thumbnailId: undefined as number | undefined
    });

    // Helper function to update site config
    const handleUpdateSiteConfig = (field: string, value: string | number | boolean | object) => {
        setSiteConfig(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Helper function to update thumbnail image
    const setThumbnailImage = (mediaId: number) => {
        setSiteConfig(prev => ({
            ...prev,
            thumbnailId: mediaId
        }));
    };

    // Check permissions
    useEffect(() => {
        if (user && !canManageSiteConfig(user)) {
            toast.error('Bạn không có quyền quản lý cấu hình trang web');
            router.push('/admin');
        }
    }, [user, router]);    // Load the site configuration
    useEffect(() => {
        async function loadSiteConfig() {
            try {
                setIsLoading(true);
                setError(null);
                const response = await getSiteConfig();

                // Get data using Strapi v5 API structure and apply proper typing
                const data = response.data || {} as SiteConfig;

                // Update robots content
                setRobotsContent(data.robots || '');

                // Update other site config fields from seoConfig
                const seoData = data.seoConfig || {} as SeoConfig;
                setSiteConfig({
                    siteName: seoData.siteName || '',
                    siteDescription: seoData.siteDescription || '',
                    siteKeywords: seoData.siteKeywords || '',
                    siteUrl: seoData.siteUrl || '',
                    siteAuthor: seoData.siteAuthor || '',
                    useTitleTemplate: seoData.useTitleTemplate ?? true,
                    titleTemplate: seoData.titleTemplate || '%s | Vietnam Tickets',
                    allowIndexing: seoData.allowIndexing !== false, // Mặc định là true nếu không có giá trị
                    thumbnailUrl: data.thumbnail?.url || '',
                    thumbnailId: data.thumbnail?.id
                });
            } catch (err) {
                console.error('Error loading site configuration:', err);
                setError('Không thể tải cấu hình trang web. Vui lòng thử lại sau.');
                toast.error('Không thể tải cấu hình trang web');
            } finally {
                setIsLoading(false);
            }
        }

        loadSiteConfig();
    }, []);

    // Define tabs
    const tabs: TabItem[] = [
        {
            id: 'robots',
            label: (
                <div className="flex items-center">
                    <FileTextIcon size={18} className="mr-2" />
                    Robots.txt
                </div>
            ),
            content: (
                <RobotsTab
                    robotsContent={robotsContent}
                    setRobotsContent={setRobotsContent}
                    isLoading={isLoading}
                    onSaveComplete={() => toast.success('Đã lưu cấu hình robots.txt thành công')}
                />
            )
        },
        {
            id: 'seo',
            label: (
                <div className="flex items-center">
                    <Globe size={18} className="mr-2" />
                    SEO & Metadata
                </div>
            ),
            content: (<SeoTab
                siteConfig={siteConfig}
                setSiteConfig={handleUpdateSiteConfig}
                setThumbnailImage={setThumbnailImage}
                isLoading={isLoading}
                onSaveComplete={() => toast.success('Đã lưu cấu hình SEO thành công')}
            />
            )
        }
    ];

    return (
        <div className="space-y-6">
            <AdminPageHeader title="Cấu hình trang web" />

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <TabContainer
                tabs={tabs}
                defaultActiveTab="robots"
            />
        </div>
    );
};

export default AdminSiteConfigTemplate;
