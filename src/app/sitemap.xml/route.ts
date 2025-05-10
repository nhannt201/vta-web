import { NextRequest, NextResponse } from 'next/server';
import { getNewsArticles } from '@/actions/newsActions';
import { getCategories } from '@/actions/categoryActions';
import { getTags } from '@/actions/tagActions';
import { getStaticPages } from '@/actions/staticPageActions';


// Time in seconds for sitemap to be cached
const SITEMAP_CACHE_TIME = {
  dynamic: 3600,   // 1 hour for dynamic content (news)
  static: 86400,   // 24 hours for static content (categories, tags, main pages)
  index: 7200      // 2 hours for sitemap index
};

// Maximum number of URLs per sitemap file (50,000 is the limit by spec)
const MAX_URLS_PER_SITEMAP = 50000;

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
export async function GET(request: NextRequest) {
  try {
    // Determine if we need sitemap index or specific sitemap
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    
    if (type === 'news') {
      const page = parseInt(searchParams.get('page') || '1', 10);
      return await generateNewsSitemap(page);
    } else if (type === 'categories') {
      return await generateCategorySitemap();
    } else if (type === 'tags') {
      return await generateTagSitemap();
    } else if (type === 'static-pages') {
      return await generateStaticPagesSitemap();
    } else if (type === 'main') {
      return await generateMainSitemap();
    } else {
      // Default: Generate sitemap index
      return await generateSitemapIndex();
    }
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}

/**
 * Generate the main sitemap index file
 */
async function generateSitemapIndex() {
  // Calculate how many news sitemap pages we need
  const allNewsCount = await getTotalNewsCount();
  const newsPages = Math.ceil(allNewsCount / MAX_URLS_PER_SITEMAP);
  
  // Create sitemap index content
  let sitemapIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap.xml?type=main`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap.xml?type=categories`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap.xml?type=tags`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap.xml?type=static-pages`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>`;

  // Add news sitemap entries
  for (let i = 1; i <= newsPages; i++) {
    sitemapIndexContent += `
  <sitemap>
    <loc>${escapeXml(`${BASE_URL}/sitemap.xml?type=news&page=${i}`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
  </sitemap>`;
  }

  sitemapIndexContent += `
</sitemapindex>`;
  return new NextResponse(sitemapIndexContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME.index}`,
    },
  });
}

/**
 * Generate a sitemap for news articles
 */
async function generateNewsSitemap(page: number) {
  const pageSize = MAX_URLS_PER_SITEMAP;
  
  // Fetch published news articles for this page
  const response = await getNewsArticles({
    page,
    pageSize,
    filters: { status: 'published' },
    sort: ['updatedAt:desc'],
  });

  // Generate URL entries for news articles
  let urlEntries = '';
  response.data.forEach(article => {
    if (article.slug) {
      // Nếu tin tức được hiển thị trực tiếp từ domain root, sử dụng slug trực tiếp
      // Nếu tin tức được hiển thị trong thư mục /news, sử dụng /news/slug
      const articleUrl = escapeXml(`${BASE_URL}/${article.slug}`); 
      urlEntries += `
  <url>
    <loc>${articleUrl}</loc>
    <lastmod>${formatSitemapDate(article.updatedAt || article.publishedAt)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
    }
  });

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME.dynamic}`,
    },
  });
}

/**
 * Generate a sitemap for categories
 */
async function generateCategorySitemap() {
  const response = await getCategories();
  const categories = response.data;
  
  // Generate URL entries for categories
  let urlEntries = '';
  categories.forEach(category => {
    if (category.slug) {
      const categoryUrl = escapeXml(`${BASE_URL}/category/${category.slug}`);
      urlEntries += `
  <url>
    <loc>${categoryUrl}</loc>
    <lastmod>${formatSitemapDate(category.updatedAt)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
    }
  });

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME.static}`,
    },
  });
}

/**
 * Generate a sitemap for tags
 */
async function generateTagSitemap() {
  const response = await getTags();
  const tags = response.data;
  
  // Generate URL entries for tags
  let urlEntries = '';
  tags.forEach(tag => {
    if (tag.slug) {
      const tagUrl = escapeXml(`${BASE_URL}/tag/${tag.slug}`);
      urlEntries += `
  <url>
    <loc>${tagUrl}</loc>
    <lastmod>${formatSitemapDate(tag.updatedAt)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`;
    }
  });

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME.static}`,
    },
  });
}

/**
 * Generate a sitemap for static pages
 */
async function generateStaticPagesSitemap() {
  const response = await getStaticPages({
    filters: { status: 'published' },
    pageSize: MAX_URLS_PER_SITEMAP
  });
  
  const staticPages = response.data;
  
  // Generate URL entries for static pages
  let urlEntries = '';
  staticPages.forEach(page => {
    if (page.slug) {
      const pageUrl = escapeXml(`${BASE_URL}/${page.slug}`);
      urlEntries += `
  <url>
    <loc>${pageUrl}</loc>
    <lastmod>${formatSitemapDate(page.updatedAt)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
    }
  });

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME.static}`,
    },
  });
}

/**
 * Generate main site sitemap
 */
async function generateMainSitemap() {
  // Core pages
  const urlEntries = `
  <url>
    <loc>${escapeXml(`${BASE_URL}/`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${escapeXml(`${BASE_URL}/about`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(`${BASE_URL}/contact`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(`${BASE_URL}/search`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${escapeXml(`${BASE_URL}/news`)}</loc>
    <lastmod>${formatSitemapDate(null)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`;
  
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}
</urlset>`;

  return new NextResponse(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${SITEMAP_CACHE_TIME.static}`,
    },
  });
}

/**
 * Get the total count of published news articles
 */
async function getTotalNewsCount(): Promise<number> {
  // Get first page with small pageSize just to get the total count
  const response = await getNewsArticles({
    page: 1,
    pageSize: 1,
    filters: { status: 'published' }
  });
  
  return response.meta.pagination.total;
}
