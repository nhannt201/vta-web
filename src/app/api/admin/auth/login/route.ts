import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { generateAuthToken } from '@/services/api/authService';
import { loginToStrapi } from '@/services/api/strapiAuthService';

export async function POST(request: Request) {
  try {
    // Get request body
    const body = await request.json();
    const { username, password } = body;
    
    // Validate request
    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: 'Username and password are required' },
        { status: 400 }
      );
    }

    try {
      // Authenticate user with Strapi using our custom login function that gets detailed role info
      const authResponse = await loginToStrapi(username, password);
      
      if (!authResponse || !authResponse.user) {
        return NextResponse.json(
          { success: false, message: 'Invalid username or password' },
          { status: 401 }
        );
      }
      
      // Generate JWT token with full user details including ID and documentId
      const token = generateAuthToken(authResponse.user);
      
      // Set token in HTTP-only cookie
      const cookieStore = await cookies();
      cookieStore.set({
        name: 'admin-auth-token',
        value: token,
        httpOnly: true,
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
      
      // Also store Strapi JWT token for API requests
      if (authResponse.jwt) {
        cookieStore.set({
          name: 'strapi-jwt',
          value: authResponse.jwt,
          httpOnly: true,
          path: '/',
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 60 * 60 * 24 * 7, // 7 days
        });
      }
      
      console.log('Login successful:', authResponse.user);
      
      return NextResponse.json({
        success: true,
        message: 'Login successful',
        user: authResponse.user,
      });
    } catch (strapiError) {
      console.error('Strapi authentication error:', strapiError);
      return NextResponse.json(
        { success: false, message: 'Invalid username or password' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
