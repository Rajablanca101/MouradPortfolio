import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';

// In-memory storage for favorites by session ID (in production, use a database)
const favoritesBySession = new Map<string, Map<string, number>>();

// Helper function to get or create session ID
async function getSessionId(request: NextRequest): Promise<string> {
  const cookieStore = await cookies();
  let sessionId = cookieStore.get('favorites-session')?.value;
  
  if (!sessionId) {
    // Create a new session ID based on IP and user agent
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';
    
    // Create a hash of IP + user agent for session ID
    sessionId = crypto
      .createHash('sha256')
      .update(`${ip}-${userAgent}`)
      .digest('hex')
      .substring(0, 32);
  }
  
  return sessionId;
}

export async function GET(request: NextRequest) {
  try {
    const sessionId = await getSessionId(request);
    
    // Get favorites for this session
    const userFavorites = favoritesBySession.get(sessionId) || new Map<string, number>();
    
    // Convert Map to object for JSON response
    const favoritesObject: Record<string, number> = {};
    userFavorites.forEach((count, designId) => {
      favoritesObject[designId] = count;
    });
    
    // Set cookie to persist session
    const response = NextResponse.json({ 
      favorites: favoritesObject,
      sessionId: process.env.NODE_ENV === 'development' ? sessionId : undefined 
    });
    
    response.cookies.set('favorites-session', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
    });
    
    return response;
  } catch (error) {
    console.error('Error getting favorites:', error);
    return NextResponse.json({ error: 'Failed to get favorites' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { designId, action } = await request.json();
    
    if (!designId || !action || (action !== 'increment' && action !== 'decrement')) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
    
    const sessionId = await getSessionId(request);
    
    // Get or create favorites for this session
    if (!favoritesBySession.has(sessionId)) {
      favoritesBySession.set(sessionId, new Map<string, number>());
    }
    const userFavorites = favoritesBySession.get(sessionId)!;
    
    // Get current count
    const currentCount = userFavorites.get(designId) || 0;
    
    // Update count
    let newCount = currentCount;
    if (action === 'increment') {
      newCount = currentCount + 1;
    } else if (action === 'decrement' && currentCount > 0) {
      newCount = currentCount - 1;
    }
    
    // Save updated count
    if (newCount === 0) {
      userFavorites.delete(designId);
    } else {
      userFavorites.set(designId, newCount);
    }
    
    const response = NextResponse.json({ 
      designId,
      count: newCount,
      sessionId: process.env.NODE_ENV === 'development' ? sessionId : undefined
    });
    
    // Set cookie to persist session
    response.cookies.set('favorites-session', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
    });
    
    return response;
  } catch (error) {
    console.error('Error updating favorites:', error);
    return NextResponse.json({ error: 'Failed to update favorites' }, { status: 500 });
  }
}