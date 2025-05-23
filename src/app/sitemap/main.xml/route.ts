export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';

// Time in seconds for sitemap to be cached
const SITEMAP_CACHE_TIME = 86400; // 24 hours for static content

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
 * GET handler for the main sitemap
 */
export async function GET() {
  try {
    return await generateMainSitemap();
  } catch (error) {
    console.error('Error generating main sitemap:', error);
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}

/**
 * Generate the main sitemap with just the homepage
 */
async function generateMainSitemap() {
  // Static paths to include in the sitemap
  const staticPaths = [
    { path: '', priority: '1.0', changefreq: 'daily' },
    { path: 'chinh-sach-quyen-rieng-tu', priority: '0.5', changefreq: 'monthly' },
    { path: 'tin-tuc', priority: '0.9', changefreq: 'weekly' },
    { path: 'dieu-khoan-dich-vu', priority: '0.5', changefreq: 'monthly' },
  ];

  // Generate sitemap content with all paths
  const urlEntries = staticPaths.map(({ path, priority, changefreq }) => `
  <url>
    <loc>${escapeXml(`${BASE_URL}${path ? `/${path}` : ''}`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('');

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME}`,
    },
  });
}
