import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { updateUser } from '@/services/api/strapiAuthService';
import { verifyAuthToken } from '@/services/api/authService';

export async function PUT(request: NextRequest) {
  try {
    // Get token from cookies
    const cookieStore = await cookies();
    const token = cookieStore.get('admin-auth-token')?.value;
    const strapiJwt = cookieStore.get('strapi-jwt')?.value;

    // If no token, user is not authenticated
    if (!token || !strapiJwt) {
      return NextResponse.json(
        {
          success: false,
          message: 'Bạn chưa đăng nhập hoặc phiên đăng nhập đã hết hạn',
        },
        { status: 401 },
      );
    }

    // Verify the token
    const user = await verifyAuthToken(token);

    // If token is invalid, user is not authenticated
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn',
        },
        { status: 401 },
      );
    }

    // Get request body
    const { id, fullName, introduce } = await request.json();

    // Check if user is updating their own profile
    if (user.id !== id) {
      return NextResponse.json(
        {
          success: false,
          message: 'Bạn không có quyền cập nhật thông tin người dùng khác',
        },
        { status: 403 },
      );
    }

    // Update user in Strapi
    await updateUser(id, { fullName, introduce }, strapiJwt);

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Cập nhật thông tin cá nhân thành công',
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Đã xảy ra lỗi khi cập nhật thông tin cá nhân',
      },
      { status: 500 },
    );
  }
}
