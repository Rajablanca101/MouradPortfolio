import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  const pathname = request.nextUrl.pathname
  
  // Log everything for debugging
  console.log('=== Middleware Debug ===')
  console.log('Hostname:', hostname)
  console.log('Pathname:', pathname)
  console.log('Full URL:', request.url)
  
  // Skip middleware for under-construction page to avoid loops
  if (pathname === '/under-construction') {
    return NextResponse.next()
  }
  
  // Show under construction for custom domain only (check both www and non-www)
  if (hostname.includes('mourad-portfolio.com')) {
    console.log('>>> MATCHED! Redirecting to under construction')
    const url = request.nextUrl.clone()
    url.pathname = '/under-construction'
    return NextResponse.rewrite(url)
  }
  
  console.log('>>> Not matched, proceeding normally')
  // Allow normal access for Vercel URLs
  return NextResponse.next()
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
}