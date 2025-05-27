'use server';

import strapiClient from '@/services/api/strapiClient';
import { SiteConfig, SiteConfigResponse, SiteConfigUpdateRequest, SeoConfig, PageMetadata, ContactConfig, FooterConfig, HeaderConfig, AnalyticsConfig } from '@/types/siteConfig';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageSiteConfig } from '@/utils/roleUtils';

// Create single type instance
const siteConfigSingle = strapiClient.single('site-config');

/**
 * Get the site configuration with default footer config if not found
 */
export async function getSiteConfig(): Promise<SiteConfigResponse> {
  // Không kiểm tra quyền cho hàm này vì cũng được sử dụng ở frontend
  try {
    const response = await siteConfigSingle.find({populate: ['thumbnail']});
    if (!response.data) {
      const currentDate = new Date().toISOString();   
        response.data = {
        id: 0,
        documentId: '0',
        robots: '',
        seoConfig: {
          siteName: '',
          siteTitle: '',
          siteDescription: '',          
          siteKeywords: '',
          siteUrl: '',
          siteAuthor: '',
          useTitleTemplate: true,
          titleTemplate: '%s | Site Name',
          allowIndexing: true,
          openGraph: {
            type: 'website',
            locale: 'vi_VN',
            site_name: ''
          },
          twitter: {
            handle: '',
            site: '',
            cardType: 'summary_large_image'
          }
        },
        analyticsConfig: {
          googleTagManagerId: '',
          googleAnalyticsId: '',
          enableGoogleTagManager: false,
          enableGoogleAnalytics: false,
          enableDebugMode: false,
          customEvents: true,
          enableConversion: false,
          enableEcommerce: false
        },contactConfig: {
          branches: [],
          faqItems: [],
          messengerUrl: 'https://m.me/VietnamTicketsGlobal/',
          supportEmail: 'support@vietnamtickets.vn',
          mainPhone: '+84 123 456 789',
          whatsappUrl: '',
          socialLinks: {
            facebook: 'https://facebook.com/vietnamtickets',
            instagram: '',
            twitter: '',
            youtube: '',
            linkedin: '',
            tiktok: '',
            zalo: 'https://zalo.me/0987654321'
          },
          showFixedActionButtons: true
        },
        footerConfig: {
          description: 'Việt Nam Tickets là đơn vị hàng đầu trong lĩnh vực đặt vé máy bay, tour du lịch, khách sạn trong và ngoài nước.',
          companyName: 'CÔNG TY CỔ PHẦN VIỆT NAM TICKETS',
          columns: [
            {
              id: 1,
              title: 'Dịch vụ của chúng tôi',
              order: 1,
              links: [
                { id: 1, label: 'Vé máy bay', url: '/ve-may-bay', order: 1 },
                { id: 2, label: 'Khách sạn', url: '#', order: 2 },
                { id: 3, label: 'Tour du lịch', url: '#', order: 3 },
                { id: 4, label: 'Dịch vụ visa', url: '#', order: 4 },
                { id: 5, label: 'Thuê xe', url: '#', order: 5 }
              ]
            },
            {
              id: 2,
              title: 'Liên kết nhanh',
              order: 2,
              links: [
                { id: 6, label: 'Chính sách', url: '/chinh-sach-quyen-rieng-tu', order: 1 },
                { id: 7, label: 'Điều khoản', url: '/dieu-khoan-dich-vu', order: 2 },
                { id: 8, label: 'Tin tức du lịch', url: '/tin-tuc', order: 3 }
              ]
            }
          ],
          showPaymentPartners: true,
          showSocialIcons: true
        },       
         headerConfig: {
          customNavItems: [],
          showDefaultItems: true
        },
        thumbnail: null,
        createdAt: currentDate,
        updatedAt: currentDate,
        publishedAt: null
      } as SiteConfig;
    }
    
    return response as SiteConfigResponse;
  } catch (error) {
    console.error('Error getting site configuration:', error);
    throw error;
  }
}

/**
 * Update site configuration when footerConfig is provided
 */
export async function updateSiteConfig(
  data: SiteConfigUpdateRequest
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền quản lý cấu hình trang web');
  }
  
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage site configuration
    if (!canManageSiteConfig(currentUser)) {
      throw new Error('You do not have permission to update site configuration');
    }

    // Create update data with proper typing
    const updateData: SiteConfigUpdateRequest = {};
    
    // Set robots.txt content if provided
    if (data.robots !== undefined) {
      updateData.robots = data.robots;
    }
    
    // Set SEO configuration if provided
    if (data.seoConfig !== undefined) {
      // If we're updating specific fields within seoConfig, 
      // make sure we don't overwrite the entire object
      if (Object.keys(data.seoConfig).length > 0) {
        // First get the current config
        const currentConfig = await getSiteConfig();
        // Use the proper Strapi v5 structure
        const currentSeoConfig = currentConfig.data?.seoConfig || {};
        
        // Then merge with the updates
        updateData.seoConfig = {
          ...currentSeoConfig,
          ...data.seoConfig
        };
      } else {
        updateData.seoConfig = data.seoConfig;
      }
    }
    
    // Set analytics configuration if provided
    if (data.analyticsConfig !== undefined) {
      // If we're updating specific fields within analyticsConfig,
      // make sure we don't overwrite the entire object
      if (Object.keys(data.analyticsConfig).length > 0) {
        // First get the current config
        const currentConfig = await getSiteConfig();
        // Use the proper Strapi v5 structure
        const currentAnalyticsConfig = currentConfig.data?.analyticsConfig || {};
        
        // Then merge with the updates
        updateData.analyticsConfig = {
          ...currentAnalyticsConfig,
          ...data.analyticsConfig
        };
      } else {
        updateData.analyticsConfig = data.analyticsConfig;
      }
    }
    
    // Set contact configuration if provided
    if (data.contactConfig !== undefined) {
      // If we're updating specific fields within contactConfig,
      // make sure we don't overwrite the entire object
      if (Object.keys(data.contactConfig).length > 0) {
        // First get the current config
        const currentConfig = await getSiteConfig();
        // Get current contact config
        const currentContactConfig = currentConfig.data?.contactConfig || {
          branches: [],
          faqItems: [],
          messengerUrl: '',
          supportEmail: '',
          mainPhone: '',
          whatsappUrl: '',
          socialLinks: {
            facebook: '',
            instagram: '',
            twitter: '',
            youtube: '',
            linkedin: '',
            tiktok: '',
            zalo: ''
          },
          showFixedActionButtons: true
        };
        
        // Then merge with the updates
        updateData.contactConfig = {
          ...currentContactConfig,
          ...data.contactConfig
        };
      } else {
        updateData.contactConfig = data.contactConfig;
      }
    }
    
    // Set footer configuration if provided
    if (data.footerConfig !== undefined) {
      // If we're updating specific fields within footerConfig,
      // make sure we don't overwrite the entire object
      if (Object.keys(data.footerConfig).length > 0) {
        // First get the current config
        const currentConfig = await getSiteConfig();
        // Get current footer config
        const currentFooterConfig = currentConfig.data?.footerConfig || {
          description: '',
          companyName: '',
          columns: [],
          showPaymentPartners: true,
          showSocialIcons: true
        };
        
        // Then merge with the updates
        updateData.footerConfig = {
          ...currentFooterConfig,
          ...data.footerConfig
        };
      } else {
        updateData.footerConfig = data.footerConfig;
      }
    }

    // Set header configuration if provided
    if (data.headerConfig !== undefined) {
      // If we're updating specific fields within headerConfig,
      // make sure we don't overwrite the entire object
      if (Object.keys(data.headerConfig).length > 0) {
        // First get the current config
        const currentConfig = await getSiteConfig();        // Get current header config
        const currentHeaderConfig = currentConfig.data?.headerConfig || {
          customNavItems: [],
          showDefaultItems: true
        };
        
        // Then merge with the updates
        updateData.headerConfig = {
          ...currentHeaderConfig,
          ...data.headerConfig
        };
      } else {
        updateData.headerConfig = data.headerConfig;
      }
    }

    try {
      const response = await siteConfigSingle.update(updateData);
      return response as unknown as { data: SiteConfig };
    } catch (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error updating site configuration:', error);
    throw error;
  }
}

/**
 * Update the SEO configuration section
 */
export async function updateSeoConfig(
  seoConfig: Partial<SeoConfig>
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền quản lý cấu hình SEO');
  }
  
  try {
    return await updateSiteConfig({ seoConfig });
  } catch (error) {
    console.error('Error updating SEO configuration:', error);
    throw error;
  }
}

/**
 * Update the robots.txt content
 */
export async function updateRobotsTxt(
  robotsContent: string
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền cập nhật robots.txt');
  }
  
  try {
    return await updateSiteConfig({ robots: robotsContent });
  } catch (error) {
    console.error('Error updating robots.txt:', error);
    throw error;
  }
}


/**
 * Update the SEO configuration and thumbnail image in a single request
 * Cập nhật cấu hình SEO và hình ảnh thumbnail trong cùng một request để giảm số lần gọi API
 * 
 * @param seoConfig Dữ liệu cấu hình SEO cần cập nhật
 * @param thumbnailId ID của hình ảnh thumbnail, undefined nếu không cập nhật thumbnail, null để xóa thumbnail
 */
export async function updateSeoConfigWithThumbnail(
  seoConfig: Partial<SeoConfig>,
  thumbnailId?: number | null
): Promise<{ data: SiteConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage site configuration
    if (!canManageSiteConfig(currentUser)) {
      throw new Error('You do not have permission to update site configuration');
    }
    
    const updateData: Record<string, unknown> = {};
    
    // First get the current config
    const currentConfig = await getSiteConfig();
    const currentSeoConfig = currentConfig.data?.seoConfig || {};
    
    // Add SEO config if provided
    updateData.seoConfig = {
      ...currentSeoConfig,
      ...seoConfig
    };
    
    // Add thumbnail if provided in params (undefined = don't update, null = remove thumbnail)
    if (thumbnailId !== undefined) {
      updateData.thumbnail = thumbnailId;
    }
    
    // Update the site configuration with a single API call
    const response = await siteConfigSingle.update(updateData);    
    return response as unknown as { data: SiteConfig };
  } catch (error) {
    console.error('Error updating site configuration and thumbnail:', error);
    throw error;
  }
}

/**
 * Cập nhật metadata cho các trang cụ thể
 * @param pageMetadata Array of page metadata objects
 */
export async function updatePageMetadata(pageMetadata: PageMetadata[]): Promise<{ data: SiteConfig }> {
  try {
    // Check permissions
    const user = await getCurrentUser();
    if (!user || !canManageSiteConfig(user)) {
      throw new Error('Không có quyền quản lý cấu hình trang web');
    }
    
    // Get existing config
    const existingConfig = await getSiteConfig();
    if (!existingConfig.data) {
      throw new Error('Không tìm thấy cấu hình trang web');
    }
    
    // Update the page metadata
    const updateData = {
      pageMetadata: pageMetadata
    };
    
    // Update the site configuration
    const response = await siteConfigSingle.update(updateData);
    return response as unknown as { data: SiteConfig };
  } catch (error) {
    console.error('Error updating page metadata:', error);
    throw error;
  }
}

/**
 * Update the contact configuration
 */
export async function updateContactConfig(
  contactConfig: Partial<ContactConfig>
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền quản lý cấu hình liên hệ');
  }
    
  try {
    if ('zaloUrl' in contactConfig && contactConfig.zaloUrl !== undefined) {
      const zaloUrl = contactConfig.zaloUrl as string;
      
      // Tạo một bản sao an toàn của contactConfig để không thay đổi tham số gốc
      const modifiedConfig = {...contactConfig};
      
      // Tạo hoặc cập nhật socialLinks với zalo
      if (!modifiedConfig.socialLinks) {
        modifiedConfig.socialLinks = { zalo: zaloUrl };
      } else {
        modifiedConfig.socialLinks = {
          ...modifiedConfig.socialLinks,
          zalo: zaloUrl
        };
      }
      
      // Gán lại về contactConfig
      contactConfig = modifiedConfig;
    }
    
    const result = await updateSiteConfig({ contactConfig });

    return result;
  } catch (error) {
    console.error('Error updating contact configuration:', error);
    throw error;
  }
}

/**
 * Update the footer configuration
 */
export async function updateFooterConfig(
  footerConfig: Partial<FooterConfig>
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền quản lý cấu hình footer');
  }
  
  try {
    return await updateSiteConfig({ footerConfig });
  } catch (error) {
    console.error('Error updating footer configuration:', error);
    throw error;
  }
}

/**
 * Update the header configuration
 */
export async function updateHeaderConfig(
  headerConfig: Partial<HeaderConfig>
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền quản lý cấu hình header');
  }
  
  try {
    return await updateSiteConfig({ headerConfig });
  } catch (error) {
    console.error('Error updating header configuration:', error);
    throw error;
  }
}

/**
 * Update the analytics configuration
 */
export async function updateAnalyticsConfig(
  analyticsConfig: Partial<AnalyticsConfig>
): Promise<{ data: SiteConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageSiteConfig(user)) {
    throw new Error('Không có quyền quản lý cấu hình analytics');
  }
  
  try {
    return await updateSiteConfig({ analyticsConfig });
  } catch (error) {
    console.error('Error updating analytics configuration:', error);
    throw error;
  }
}
