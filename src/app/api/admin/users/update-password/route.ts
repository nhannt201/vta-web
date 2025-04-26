import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import strapiAuthService from '@/services/api/strapiAuthService';
import { verifyAuthToken } from '@/services/api/authService';

export async function PUT(request: NextRequest) {
    try {
        // Lấy JWT token từ cookies
        const cookieStore = await cookies();
        const strapiJwt = cookieStore.get('strapi-jwt')?.value;
        const authToken = cookieStore.get('admin-auth-token')?.value;

        if (!strapiJwt || !authToken) {
            return NextResponse.json({ 
                success: false, 
                message: 'Unauthorized' 
            }, { status: 401 });
        }        // Xác thực token
        try {
            const decoded = await verifyAuthToken(authToken);
            if (!decoded) {
                return NextResponse.json({ 
                    success: false, 
                    message: 'Invalid authentication token' 
                }, { status: 401 });
            }
        } catch {
            return NextResponse.json({ 
                success: false, 
                message: 'Invalid authentication token' 
            }, { status: 401 });
        }

        // Lấy dữ liệu từ request
        const { id, newPassword } = await request.json();

        if (!id || !newPassword) {
            return NextResponse.json({ 
                success: false, 
                message: 'Missing required data' 
            }, { status: 400 });
        }

        // Sử dụng Strapi API để cập nhật mật khẩu
        try {
            await strapiAuthService.updateUserPassword(
                id, 
                newPassword,
                strapiJwt
            );

            return NextResponse.json({ 
                success: true, 
                message: 'Password updated successfully'            }, { status: 200 });        } catch (error: unknown) {
            console.error('Strapi password update error:', error);
            
            // Xử lý lỗi từ Strapi
            const errorMessage = error instanceof Error ? error.message : 'Failed to update password';
            return NextResponse.json({ 
                success: false, 
                message: errorMessage 
            }, { status: 500 });
        }
    } catch (error) {
        console.error('Password update error:', error);
        return NextResponse.json({ 
            success: false, 
            message: 'Internal server error' 
        }, { status: 500 });
    }
}
