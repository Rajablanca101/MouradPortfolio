import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  
  // Show under construction for custom domain only
  if (hostname.includes('mourad-portfolio.com')) {
    const url = request.nextUrl.clone()
    url.pathname = '/under-construction'
    return NextResponse.rewrite(url)
  }
  
  // Allow normal access for Vercel URLs
  return NextResponse.next()
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico|under-construction).*)',
}