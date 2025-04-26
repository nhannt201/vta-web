import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getUserDetails } from '@/services/api/strapiAuthService';
import { verifyAuthToken } from '@/services/api/authService';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Kiểm tra xác thực
    const cookieStore = await cookies();
    const authToken = cookieStore.get('admin-auth-token')?.value;
    const strapiJwt = cookieStore.get('strapi-jwt')?.value;
    
    if (!authToken || !strapiJwt) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized access' },
        { status: 401 }
      );
    }

    // Xác thực token
    try {
      const decoded = await verifyAuthToken(authToken);
      
      if (!decoded) {
        return NextResponse.json(
          { success: false, message: 'Invalid authentication token' },
          { status: 401 }
        );
      }
      
      // Lấy ID của người dùng từ params
      const userId = parseInt(params.id);
      
      if (isNaN(userId)) {
        return NextResponse.json(
          { success: false, message: 'Invalid user ID' },
          { status: 400 }
        );
      }
      
      // Lấy thông tin chi tiết của người dùng
      const user = await getUserDetails(userId, strapiJwt);
      
      // Trả về thông tin người dùng đã lấy
      return NextResponse.json({
        success: true,
        user
      });
    } catch (tokenError) {
      console.error('Token verification error:', tokenError);
      return NextResponse.json(
        { success: false, message: 'Invalid authentication token' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Error fetching user details:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
