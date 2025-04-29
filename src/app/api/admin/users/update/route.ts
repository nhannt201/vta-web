import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyAuthToken } from '@/services/api/authService';
import { updateUser } from '@/services/api/strapiAuthService';

export async function PUT(request: NextRequest) {
  try {
    // Kiểm tra xác thực và quyền admin
    const cookieStore = await cookies();
    const authToken = cookieStore.get('admin-auth-token')?.value;
    const strapiJwt = cookieStore.get('strapi-jwt')?.value;

    if (!authToken || !strapiJwt) {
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

      // Lấy thông tin người dùng cần cập nhật từ request body
      const body = await request.json();
      const { id, username, email, role, blocked, fullName } = body;

      // Xác thực dữ liệu đầu vào
      if (!id) {
        return NextResponse.json(
          { success: false, message: 'User ID is required' },
          { status: 400 },
        );
      } // Chuẩn bị dữ liệu cập nhật
      const updateData: {
        username?: string;
        email?: string;
        role?: number;
        blocked?: boolean;
        fullName?: string;
      } = {};

      if (username !== undefined) updateData.username = username;
      if (email !== undefined) updateData.email = email;
      if (role !== undefined) updateData.role = role;
      if (blocked !== undefined) updateData.blocked = blocked;
      if (fullName !== undefined) updateData.fullName = fullName;

      // Cập nhật người dùng trong Strapi
      const updatedUser = await updateUser(id, updateData, strapiJwt);

      // Trả về thông tin người dùng đã cập nhật
      return NextResponse.json({
        success: true,
        message: 'User updated successfully',
        user: updatedUser,
      });
    } catch (tokenError) {
      console.error('Token verification error:', tokenError);
      return NextResponse.json(
        { success: false, message: 'Invalid authentication token' },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error('Error updating user:', error);

    // Check if it's a Strapi error with more details
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 },
    );
  }
}
