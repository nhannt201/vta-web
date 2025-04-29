'use server';

import strapiClient from '@/services/api/strapiClient';
import { SiteConfig, SiteConfigResponse, SiteConfigUpdateRequest, SeoConfig } from '@/types/siteConfig';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageSiteConfig } from '@/utils/roleUtils';

// Create single type instance
const siteConfigSingle = strapiClient.single('site-config');

/**
 * Get the site configuration
 */
export async function getSiteConfig(): Promise<SiteConfigResponse> {
  try {
    const response = await siteConfigSingle.find();
    
    // If we don't have a response, initialize empty seoConfig
    if (!response.data) {
      response.data = {
        id: 0,
        robots: '',
        seoConfig: {
          siteName: '',
          siteTitle: '',
          siteDescription: '',
          siteKeywords: '',
          siteUrl: '',
          siteAuthor: '',
          siteLocale: 'vi-VN',
          socialImage: {
            url: '',
            width: 1200,
            height: 630,
            alt: ''
          }
        }
      };
    }
    
    return response as SiteConfigResponse;
  } catch (error) {
    console.error('Error getting site configuration:', error);
    throw error;
  }
}

/**
 * Update the site configuration
 */
export async function updateSiteConfig(
  data: SiteConfigUpdateRequest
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
      // Update the site configuration
    const response = await siteConfigSingle.update(updateData);
    return response as unknown as { data: SiteConfig };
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
  try {
    return await updateSiteConfig({ robots: robotsContent });
  } catch (error) {
    console.error('Error updating robots.txt:', error);
    throw error;
  }
}
