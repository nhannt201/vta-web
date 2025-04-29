import { NextResponse } from 'next/server';
import { getSiteConfig } from '@/actions/siteConfigActions';

export async function GET() {
  try {
    // Fetch the site configuration from Strapi
    const siteConfigResponse = await getSiteConfig();
    
    // Check if robots data exists and is not empty
    const robotsContent = siteConfigResponse?.data?.robots || '';
    
    if (!robotsContent.trim()) {
      throw new Error('Robots.txt content is empty');
    }

    // Return the robots.txt content with the proper content type
    return new NextResponse(robotsContent, {
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
      },
    });
  } catch (error) {
    console.error('Error serving robots.txt:', error);
    
    // Return a default robots.txt in case of error
    const defaultRobots = `User-agent: *
Allow: /
Disallow: /admin
Sitemap: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://vietnam-tickets.com'}/sitemap.xml`;
    
    return new NextResponse(defaultRobots, {
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
      },
    });
  }
}
