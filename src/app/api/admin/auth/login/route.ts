import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { generateAuthToken } from '@/services/api/authService';
import { AdminUser } from '@/types/admin';

// Admin users information moved here from authService
// Since this file is a server-side route, this data will not be exposed to the client
const ADMIN_USERS: AdminUser[] = [
  {
    username: 'admin',
    // In production, you would use hashed passwords
    password: 'adminpassword123', 
    role: 'admin',
    name: 'Admin User',
    email: 'admin@vietnamtickets.com',
  },
  {
    username: 'editor',
    password: 'editorpassword123',
    role: 'editor',
    name: 'Editor User',
    email: 'editor@vietnamtickets.com',
  },
];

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
      // Authenticate user directly here instead of using authService
    // Find user by username
    const user = ADMIN_USERS.find((u) => u.username === username);
    
    // If user is not found or password doesn't match
    if (!user || user.password !== password) {
      return NextResponse.json(
        { success: false, message: 'Invalid username or password' },
        { status: 401 }
      );
    }
    
    // Generate JWT token
    const token = generateAuthToken(user);
    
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
    
    // Return user data without password
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
