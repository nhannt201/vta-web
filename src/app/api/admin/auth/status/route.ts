import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyAuthToken } from '@/services/api/authService';

export async function GET() {
  try {    // Get token from cookies
    const cookieStore = await cookies();
    const token = cookieStore.get('admin-auth-token')?.value;
    const strapiJwt = cookieStore.get('strapi-jwt')?.value;
    
    // If no token, user is not authenticated
    if (!token) {
      return NextResponse.json({ 
        isAuthenticated: false,
        message: 'No authentication token found'
      });
    }
    
    // Verify the token
    const user = await verifyAuthToken(token);
    
    // If token is invalid, user is not authenticated
    if (!user) {
      cookieStore.delete('admin-auth-token');
      return NextResponse.json({
        isAuthenticated: false,
        message: 'Invalid or expired token'
      });
    }
      // User is authenticated
    return NextResponse.json({
      isAuthenticated: true,
      message: 'User is authenticated',
      user,
      jwt: strapiJwt
    });
  } catch (error) {
    console.error('Auth status error:', error);
    return NextResponse.json(
      { isAuthenticated: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
