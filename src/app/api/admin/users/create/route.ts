import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createUser } from '@/services/api/strapiAuthService';
import { verifyAuthToken } from '@/services/api/authService';

export async function POST(request: NextRequest) {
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

      // Lấy thông tin người dùng mới từ request body
      const body = await request.json();
      const { username, email, password, role, fullName, introduce } = body;

      // Xác thực dữ liệu đầu vào
      if (!username || !email || !password || !role) {
        return NextResponse.json(
          {
            success: false,
            message: 'Username, email, password, and role are required',
          },
          { status: 400 },
        );
      }

      // Tạo người dùng mới trong Strapi
      const newUser = await createUser(
        {
          username,
          email,
          password,
          role,
          fullName,
          introduce,
        },
        strapiJwt,
      );

      // Trả về thông tin người dùng mới đã tạo
      return NextResponse.json({
        success: true,
        message: 'User created successfully',
        user: newUser,
      });
    } catch (tokenError) {
      console.error('Token verification error:', tokenError);
      return NextResponse.json(
        { success: false, message: 'Invalid authentication token' },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 },
    );
  }
}
