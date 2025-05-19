import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Handle redirect from /sitemap to /sitemap.xml
  if (pathname === '/sitemap') {
    return NextResponse.redirect(new URL('/sitemap.xml', request.url));
  }
  
  return NextResponse.next();
}

// Match only /sitemap path
export const config = {
  matcher: ['/sitemap'],
};
