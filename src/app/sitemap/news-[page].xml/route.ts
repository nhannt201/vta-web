import { NextResponse } from 'next/server';
import { getNewsArticles } from '@/actions/newsActions';

// Time in seconds for sitemap to be cached
const SITEMAP_CACHE_TIME = 3600; // 1 hour for dynamic content (news)

// Maximum number of URLs per sitemap file
const MAX_URLS_PER_SITEMAP = 1000;

// Base URL from environment variables
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

/**
 * Format a date for the sitemap
 */
const formatSitemapDate = (dateString: string | null): string => {
  if (!dateString) return new Date().toISOString().split('T')[0];
  return new Date(dateString).toISOString().split('T')[0];
};

/**
 * Escape XML special characters in a URL string
 */
const escapeXml = (unsafe: string): string => {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
};

/**
 * Define the segment configuration for dynamic route parameters
 */
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

/**
 * GET handler for the news sitemap
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ page: string }> }
) {
  try {
    // Get page number from the params - await the params promise
    const resolvedParams = await params;
    const page = parseInt(resolvedParams.page, 10);
    
    // Validate page number
    if (isNaN(page) || page < 1) {
      return new NextResponse('Invalid page number', { status: 400 });
    }
    
    return await generateNewsSitemap(page);
  } catch (error) {
    console.error('Error generating news sitemap:', error);
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}

/**
 * Generate a sitemap for news articles with pagination
 */
async function generateNewsSitemap(page: number) {
  const pageSize = MAX_URLS_PER_SITEMAP;
  
  // Fetch published news articles for this page
  const response = await getNewsArticles({
    page,
    pageSize,
    filters: { status: 'published' },
    sort: ['publishedAt:desc'],
  });

  // Generate URL entries for news articles with image information
  let urlEntries = '';
  response.data.forEach(article => {
    if (article.slug) {
      const articleUrl = escapeXml(`${BASE_URL}/${article.slug}`);
      
      // Start the URL entry
      urlEntries += `
  <url>
    <loc>${articleUrl}</loc>
    <lastmod>${formatSitemapDate(article.updatedAt || article.publishedAt)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>`;
      
      // Add image data if available - use BASE_URL for image URL if it's a relative path
      if (article.image) {
        const imageUrl = article.image.url.startsWith('http') 
          ? article.image.url 
          : `${BASE_URL}${article.image.url}`;
        
        urlEntries += `
    <image:image>
      <image:loc>${escapeXml(imageUrl)}</image:loc>
      <image:title>${escapeXml(article.image.alternativeText || article.title)}</image:title>
      <image:caption>${escapeXml(article.image.caption || article.title)}</image:caption>
    </image:image>`;
      }
      
      // Close the URL entry
      urlEntries += `
  </url>`;
    }
  });

  // Create the complete sitemap content with proper XML namespaces
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME}`,
    },
  });
}
