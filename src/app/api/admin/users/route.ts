import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getAllUsers } from '@/services/api/strapiAuthService';
import { verifyAuthToken } from '@/services/api/authService';

export async function GET() {
  try {
    // Kiểm tra xác thực và quyền admin
    const cookieStore = await cookies();
    const authToken = cookieStore.get('admin-auth-token')?.value;

    if (!authToken) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized access' },
        { status: 401 },
      );
    }

    // Xác thực token
    try {
      const decoded = await verifyAuthToken(authToken);

      if (!decoded) {
        return NextResponse.json(
          { success: false, message: 'Invalid authentication token' },
          { status: 401 },
        );
      }

      // Kiểm tra quyền admin
      if (decoded.role !== 'admin') {
        return NextResponse.json(
          {
            success: false,
            message: 'Access denied. Admin privileges required.',
          },
          { status: 403 },
        );
      }

      // Lấy danh sách người dùng từ Strapi sử dụng API token từ .env
      const users = await getAllUsers();

      // Trả về danh sách người dùng
      return NextResponse.json({
        success: true,
        users,
      });
    } catch (tokenError) {
      console.error('Token verification error:', tokenError);
      return NextResponse.json(
        { success: false, message: 'Invalid authentication token' },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 },
    );
  }
}
