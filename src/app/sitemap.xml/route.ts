export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getNewsArticles } from '@/actions/newsActions';

// Time in seconds for sitemap to be cached
const SITEMAP_CACHE_TIME = 7200; // 2 hours for sitemap index

// Maximum number of URLs per sitemap file (50,000 is the limit by spec, but we'll use a smaller number)
const MAX_URLS_PER_SITEMAP = 1000; // Using a smaller value for easier pagination demonstration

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
 * GET handler for the sitemap route
 */
export async function GET() {
  try {
    return await generateSitemapIndex();
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}

/**
 * Generate the main sitemap index file that points to child sitemaps
 */
async function generateSitemapIndex() {
  // Get news count to determine pagination
  const response = await getNewsArticles({
    page: 1,
    pageSize: 1,
    filters: { status: 'published' }
  });
  
  const totalNews = response.meta.pagination.total;
  const newsPages = Math.ceil(totalNews / MAX_URLS_PER_SITEMAP);
    // Create sitemap index content
  let sitemapIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap/main.xml`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>`;
  // Add news sitemap entries with pagination
  for (let i = 1; i <= newsPages; i++) {
    sitemapIndexContent += `
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap/news-${i}.xml`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>`;
  }

  // Close the sitemap index
  sitemapIndexContent += `
</sitemapindex>`;

  return new NextResponse(sitemapIndexContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME}`,
    },
  });
}
