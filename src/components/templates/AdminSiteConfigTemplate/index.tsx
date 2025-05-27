'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSiteConfig } from '@/actions/siteConfigActions';
import { SiteConfig, SeoConfig, ContactConfig, FooterConfig, HeaderConfig, AnalyticsConfig } from '@/types/siteConfig';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { toast } from 'react-hot-toast';
import useAdminStore from '@/store/useAdminStore';
import { canManageSiteConfig } from '@/utils/roleUtils';
import TabContainer, { TabItem } from '@/components/molecules/TabContainer';
import RobotsTab from './tabs/RobotsTab';
import SeoTab from './tabs/SeoTab';
import ContactConfigTab from './tabs/ContactConfigTab';
import FooterConfigTab from './tabs/FooterConfigTab';
import HeaderConfigTab from './tabs/HeaderConfigTab';
import AnalyticsTab from './tabs/AnalyticsTab';
import { FileTextIcon, Globe, Phone, Layout, Navigation, BarChart3 } from 'lucide-react';
import { MediaFile } from '@/types/media';

interface AdminSiteConfigTemplateProps {
    initialData?: {
        robotsContent?: string;
        seoConfig?: SeoConfig;
        contactConfig?: ContactConfig;
        footerConfig?: FooterConfig;
        headerConfig?: HeaderConfig;
        analyticsConfig?: AnalyticsConfig;
        thumbnail?: MediaFile | null;
    };
}

const AdminSiteConfigTemplate: React.FC<AdminSiteConfigTemplateProps> = ({
    initialData
}) => {
    const router = useRouter();
    const { user } = useAdminStore();
    const [isLoading, setIsLoading] = useState(!initialData);
    const [error, setError] = useState<string | null>(null);

    // Site configuration state
    const [robotsContent, setRobotsContent] = useState(initialData?.robotsContent || '');

    const [siteConfig, setSiteConfig] = useState({
        siteName: initialData?.seoConfig?.siteName || '',
        siteDescription: initialData?.seoConfig?.siteDescription || '',
        siteKeywords: initialData?.seoConfig?.siteKeywords || '',
        siteUrl: initialData?.seoConfig?.siteUrl || '',
        siteAuthor: initialData?.seoConfig?.siteAuthor || '',
        useTitleTemplate: initialData?.seoConfig?.useTitleTemplate ?? true,
        titleTemplate: initialData?.seoConfig?.titleTemplate || '%s | Vietnam Tickets', allowIndexing: initialData?.seoConfig?.allowIndexing !== false, thumbnailUrl: initialData?.thumbnail?.url || '',
        thumbnailId: initialData?.thumbnail?.id as number | undefined
    });

    // Contact configuration state
    const [contactConfig, setContactConfig] = useState<ContactConfig>({
        branches: initialData?.contactConfig?.branches || [],
        faqItems: initialData?.contactConfig?.faqItems || [],
        messengerUrl: initialData?.contactConfig?.messengerUrl || '',
        supportEmail: initialData?.contactConfig?.supportEmail || '',
        mainPhone: initialData?.contactConfig?.mainPhone || ''
    });

    // Footer configuration state
    const [footerConfig, setFooterConfig] = useState<FooterConfig>(
        initialData?.footerConfig || {
            description: '',
            companyName: '',
            columns: [],
            showPaymentPartners: true,
            showSocialIcons: true
        }
    );    // Header configuration state
    const [headerConfig, setHeaderConfig] = useState<HeaderConfig>(
        initialData?.headerConfig || {
            customNavItems: [],
            showDefaultItems: true,
            defaultItemTitles: {}
        }
    );    // Analytics configuration state
    const [analyticsConfig, setAnalyticsConfig] = useState<AnalyticsConfig>(
        initialData?.analyticsConfig || {
            googleTagManagerId: '',
            googleAnalyticsId: '',
            googleSiteVerification: '',
            enableGoogleTagManager: false,
            enableGoogleAnalytics: false,
            enableDebugMode: false,
            customEvents: true,
            enableConversion: false,
            enableEcommerce: false
        }
    );

    // Helper function to update site config
    const handleUpdateSiteConfig = (field: string, value: string | number | boolean | object) => {
        setSiteConfig(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Helper function to update contact config
    const handleUpdateContactConfig = (field: string, value: unknown) => {
        setContactConfig(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Helper function to handle footer config updates
    const handleUpdateFooterConfig = (updatedFooterConfig: FooterConfig) => {
        setFooterConfig(updatedFooterConfig);
    };

    // Helper function to handle header config updates
    const handleUpdateHeaderConfig = (updatedHeaderConfig: HeaderConfig) => {
        setHeaderConfig(updatedHeaderConfig);
    };

    // Helper function to handle analytics config updates
    const handleUpdateAnalyticsConfig = (updatedAnalyticsConfig: AnalyticsConfig) => {
        setAnalyticsConfig(updatedAnalyticsConfig);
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
    }, [user, router]);

    // Load the site configuration if initialData is not provided
    useEffect(() => {
        // Nếu đã có dữ liệu từ props, không cần fetch lại
        if (initialData) {
            setIsLoading(false);
            return;
        }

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
                    titleTemplate: seoData.titleTemplate || '%s | Vietnam Tickets', allowIndexing: seoData.allowIndexing !== false, // Mặc định là true nếu không có giá trị
                    thumbnailUrl: data.thumbnail?.url || '',
                    thumbnailId: data.thumbnail?.id as number | undefined
                });

                // Update contact configuration
                const contactData = data.contactConfig || {} as ContactConfig;
                setContactConfig({
                    branches: contactData.branches || [],
                    faqItems: contactData.faqItems || [],
                    messengerUrl: contactData.messengerUrl || '',
                    supportEmail: contactData.supportEmail || '',
                    mainPhone: contactData.mainPhone || ''
                });

                // Update footer configuration
                setFooterConfig(data.footerConfig || {
                    description: '',
                    companyName: '',
                    columns: [],
                    showPaymentPartners: true,
                    showSocialIcons: true
                });                // Update header configuration
                setHeaderConfig(data.headerConfig || {
                    customNavItems: [],
                    showDefaultItems: true
                });                // Update analytics configuration
                setAnalyticsConfig(data.analyticsConfig || {
                    googleTagManagerId: '',
                    googleAnalyticsId: '',
                    googleSiteVerification: '',
                    enableGoogleTagManager: false,
                    enableGoogleAnalytics: false,
                    enableDebugMode: false,
                    customEvents: true,
                    enableConversion: false,
                    enableEcommerce: false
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
    }, [initialData]);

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
        },
        {
            id: 'contact',
            label: (
                <div className="flex items-center">
                    <Phone size={18} className="mr-2" />
                    Liên hệ
                </div>
            ), content: (<ContactConfigTab
                contactConfig={contactConfig}
                setContactConfig={handleUpdateContactConfig}
                isLoading={isLoading} onSaveComplete={() => {
                    toast.success('Đã lưu cấu hình liên hệ thành công');
                    // Không làm gì thêm ở đây để tránh reset dữ liệu
                    // ContactConfigTab đã xử lý việc lưu và cập nhật state thích hợp
                }}
            />
            )
        },
        {
            id: 'footer',
            label: (
                <div className="flex items-center">
                    <Layout size={18} className="mr-2" />
                    Chân trang
                </div>
            ),
            content: (<FooterConfigTab
                initialData={footerConfig}
                onUpdateSuccess={handleUpdateFooterConfig}
            />
            )
        },
        {
            id: 'header',
            label: (
                <div className="flex items-center">
                    <Navigation size={18} className="mr-2" />
                    Đầu trang
                </div>
            ),
            content: (<HeaderConfigTab
                initialData={headerConfig}
                onUpdateSuccess={handleUpdateHeaderConfig}
            />
            )
        }, {
            id: 'analytics',
            label: (
                <div className="flex items-center">
                    <BarChart3 size={18} className="mr-2" />
                    Analytics
                </div>
            ),
            content: (<AnalyticsTab
                analyticsConfig={analyticsConfig}
                setAnalyticsConfig={handleUpdateAnalyticsConfig}
                isLoading={isLoading}
                onSaveComplete={() => toast.success('Đã lưu cấu hình Analytics thành công')}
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
