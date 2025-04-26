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
    
    // Lấy thông tin người dùng mới nhất từ Strapi
    try {
      const response = await fetch(
        `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users/me?populate=role`, 
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${strapiJwt}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const userData = await response.json();
        // Cập nhật thông tin người dùng với dữ liệu mới nhất từ Strapi
        const serverRole = userData.role?.type === 'admin' ? 'admin' : 'editor';
        
        // Tạo đối tượng user cập nhật với thông tin mới nhất
        const updatedUser = {
          ...user,
          role: serverRole,
          fullName: userData.fullName,
          introduce: userData.introduce
        };
        
        // Trả về thông tin người dùng cập nhật
        return NextResponse.json({
          isAuthenticated: true,
          message: 'User is authenticated',
          user: updatedUser,
          jwt: strapiJwt
        });
      }
    } catch (fetchError) {
      console.error('Error fetching updated user data:', fetchError);
      // Nếu không lấy được thông tin mới, vẫn trả về thông tin hiện có
    }
    
    // Fallback: User is authenticated with existing data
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
