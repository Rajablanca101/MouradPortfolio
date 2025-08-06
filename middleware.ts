import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  
  // Log the hostname for debugging
  console.log('Middleware: hostname =', hostname)
  
  // Show under construction for custom domain only (check both www and non-www)
  if (hostname.includes('mourad-portfolio.com') || hostname === 'mourad-portfolio.com' || hostname === 'www.mourad-portfolio.com') {
    console.log('Middleware: Redirecting to under construction')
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