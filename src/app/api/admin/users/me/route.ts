import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    // Lấy JWT token từ cookie
    const cookieStore = await cookies();
    const strapiJwt = cookieStore.get('strapi-jwt')?.value;
    if (!strapiJwt) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized access', shouldLogout: true },
        { status: 401 },
      );
    }

    try {
      // Gọi API Strapi để lấy thông tin người dùng hiện tại
      const response = await fetch(
        `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users/me?populate=role`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${strapiJwt}`,
            'Content-Type': 'application/json',
          },
        },
      );

      if (!response.ok) {
        // Nếu API trả về lỗi, yêu cầu người dùng đăng xuất
        return NextResponse.json(
          {
            success: false,
            message: 'Failed to get current user',
            shouldLogout: true,
          },
          { status: response.status },
        );
      }

      // Parse dữ liệu nhận được
      const userData = await response.json();

      return NextResponse.json({
        success: true,
        user: userData,
      });
    } catch (error) {
      console.error('Error fetching current user:', error);
      return NextResponse.json(
        {
          success: false,
          message: 'Error fetching user data',
          shouldLogout: true,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error',
        shouldLogout: true,
      },
      { status: 500 },
    );
  }
}
