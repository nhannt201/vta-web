import { AdminUser, StrapiAuthResponse, StrapiUser, StrapiRole } from '@/types/admin';

// Định nghĩa kiểu dữ liệu cho phản hồi từ Strapi
interface StrapiUserResponse {
  jwt: string;
  user: {
    id: number;
    documentId: string;
    username: string;
    email: string;
    provider: string;
    confirmed: boolean;
    blocked: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    role?: {
      id: number;
      name: string;
      description: string;
      type: string;
    };
    // Có thể có thêm các trường khác tùy thuộc vào cấu hình Strapi của bạn
  };
}

export async function loginToStrapi(identifier: string, password: string): Promise<StrapiAuthResponse> {
  try {
    // Gọi API đăng nhập của Strapi theo hướng dẫn chính thức
    const response = await fetch(`${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/auth/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier,
        password,
      }),
    });

    // Xử lý lỗi HTTP
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Authentication failed');
    }
    
    // Parse dữ liệu phản hồi
    const data = await response.json() as StrapiUserResponse;
    
    // Kiểm tra dữ liệu phản hồi
    if (!data.user || !data.jwt) {
      throw new Error('Invalid user data received from Strapi');
    }

    // Kiểm tra xem người dùng có bị chặn hay chưa xác nhận không
    if (data.user.blocked) {
      throw new Error('User account is blocked');
    }

    if (!data.user.confirmed) {
      throw new Error('User account is not confirmed');
    }

    try {
      // Sau khi login thành công, lấy thông tin chi tiết của user bao gồm cả role
      const userDetail = await getUserDetails(data.user.id, data.jwt);
      
      // Map dữ liệu user từ Strapi sang định dạng AdminUser của ứng dụng
      const adminUser: AdminUser = {
        id: userDetail.id,
        documentId: userDetail.documentId,
        username: userDetail.username,
        password: '', // Không lưu trữ mật khẩu
        role: userDetail.role?.type === 'admin' ? 'admin' : 'editor',
        name: userDetail.username,
        email: userDetail.email,
      };

      // Trả về thông tin người dùng và JWT token
      return {
        user: adminUser,
        jwt: data.jwt,
      };
    } catch (detailError) {
      console.error('Error fetching user details:', detailError);
      
      // Fallback nếu không lấy được thông tin chi tiết
      const adminUser: AdminUser = {
        id: data.user.id,
        documentId: data.user.documentId,
        username: data.user.username,
        password: '', // Không lưu trữ mật khẩu
        role: data.user.role?.type === 'admin' ? 'admin' : 'editor',
        name: data.user.username,
        email: data.user.email,
      };

      return {
        user: adminUser,
        jwt: data.jwt,
      };
    }
  } catch (error) {
    console.error('Strapi login error:', error);
    throw error;
  }
}

// Hàm lấy thông tin chi tiết của user từ Strapi
export async function getUserDetails(userId: number, token: string): Promise<StrapiUser> {
  try {
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users/${userId}?populate=role`, 
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch user details: ${response.status}`);
    }

    const userData = await response.json();
    return userData as StrapiUser;
  } catch (error) {
    console.error('Error fetching user details:', error);
    throw error;
  }
}

// Hàm tạo user mới (chỉ admin mới có quyền sử dụng)
export async function createUser(
  userData: { username: string; email: string; password: string; role: number },
  token: string
): Promise<StrapiUser> {
  try {
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users`, 
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...userData,
          confirmed: true
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to create user');
    }

    const newUser = await response.json();
    return newUser as StrapiUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

// Hàm lấy danh sách tất cả users (chỉ admin mới có quyền sử dụng)
export async function getAllUsers(token?: string): Promise<StrapiUser[]> {
  try {
    // Ưu tiên sử dụng token được truyền vào, nếu không có thì sử dụng API token từ biến môi trường
    const authToken = token || process.env.STRAPI_API_TOKEN;
    
    if (!authToken) {
      throw new Error('No authentication token available');
    }
    
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users?populate=role`, 
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.status}`);
    }

    const users = await response.json();
    return users as StrapiUser[];
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}

// Hàm lấy danh sách các roles (cả sử dụng userToken hoặc API token từ .env)
export async function getRoles(token?: string): Promise<StrapiRole[]> {
  try {
    // Ưu tiên sử dụng token được truyền vào (JWT token của người dùng), 
    // nếu không có thì sử dụng API token từ biến môi trường
    const authToken = token || process.env.STRAPI_API_TOKEN;
    
    if (!authToken) {
      throw new Error('No authentication token available');
    }
    
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users-permissions/roles`, 
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch roles: ${response.status}`);
    }

    const rolesData = await response.json();
    return rolesData.roles as StrapiRole[];
  } catch (error) {
    console.error('Error fetching roles:', error);
    throw error;
  }
}

// Hàm cập nhật thông tin người dùng (chỉ admin mới có quyền sử dụng)
export async function updateUser(
  userId: number,
  userData: { username?: string; email?: string; role?: number; blocked?: boolean },
  token: string
): Promise<StrapiUser> {
  try {
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users/${userId}`, 
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `Failed to update user: ${response.status}`);
    }

    const updatedUser = await response.json();
    return updatedUser as StrapiUser;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

// Hàm xóa người dùng (chỉ admin mới có quyền sử dụng)
export async function deleteUser(userId: number, token: string): Promise<void> {
  try {
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users/${userId}`, 
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `Failed to delete user: ${response.status}`);
    }
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
}

// Hàm cập nhật mật khẩu người dùng
export async function updateUserPassword(
  userId: number,
  newPassword: string,
  token: string
): Promise<void> {
  try {
    const response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/users/${userId}`, 
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password: newPassword,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `Failed to update password: ${response.status}`);
    }
  } catch (error) {
    console.error('Error updating password:', error);
    throw error;
  }
}

// Tạo đối tượng service để export
const strapiAuthService = {
  loginToStrapi,
  getUserDetails,
  createUser,
  getAllUsers,
  getRoles,
  updateUser,
  deleteUser,
  updateUserPassword
};

export default strapiAuthService;
