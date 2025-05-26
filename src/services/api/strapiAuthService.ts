import {
  AdminUser,
  StrapiAuthResponse,
  StrapiUser,
  StrapiRole,
} from '@/types/admin';
import axios from 'axios';

// URL cơ sở cho Strapi API
const STRAPI_BASE_URL =
  process.env.STRAPI_API_URL || 'http://localhost:1337/api';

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
    fullName?: string;
    introduce?: string | null;
    role?: {
      id: number;
      name: string;
      description: string;
      type: string;
    };
  };
}

export async function loginToStrapi(
  identifier: string,
  password: string,
): Promise<StrapiAuthResponse> {
  try {
    // Đối với login, sử dụng API auth của Strapi
    const response = await axios.post(`${STRAPI_BASE_URL}/auth/local`, {
      identifier,
      password,
    });

    const data = response.data as StrapiUserResponse;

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
      const userDetail = await getUserMe( data.jwt);

      // Map dữ liệu user từ Strapi sang định dạng AdminUser của ứng dụng
      const adminUser: AdminUser = {
        id: userDetail.id,
        documentId: userDetail.documentId,
        username: userDetail.username,
        role: userDetail.role.type,
        name: userDetail.username,
        email: userDetail.email,
        fullName: userDetail.fullName,
        introduce: userDetail.introduce,
      };

      console.log('adminUser:', adminUser);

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
        role: data.user.role?.type || 'collaborator', // Mặc định là collaborator nếu không có role
        name: data.user.username,
        email: data.user.email,
        fullName: data.user.fullName,
        introduce: data.user.introduce,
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

// Get my info
export async function getUserMe(
  token: string,
): Promise<StrapiUser> {
  try {
    const response = await axios.get(`${STRAPI_BASE_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        populate: ['role'],
      },
    });

    return response.data as StrapiUser;
  } catch (error) {
    console.error('Error fetching user details:', error);
    throw error;
  }
}

// Hàm lấy thông tin chi tiết của user từ Strapi
export async function getUserDetails(
  userId: number,
  token: string,
): Promise<StrapiUser> {
  try {
    const response = await axios.get(`${STRAPI_BASE_URL}/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        populate: ['role'],
      },
    });

    return response.data as StrapiUser;
  } catch (error) {
    console.error('Error fetching user details:', error);
    throw error;
  }
}

// Hàm tạo user mới (chỉ admin mới có quyền sử dụng)
export async function createUser(
  userData: {
    username: string;
    email: string;
    password: string;
    role: number;
    fullName?: string;
    introduce?: string | null;
  },
  token: string,
): Promise<StrapiUser> {
  try {
    const response = await axios.post(
      `${STRAPI_BASE_URL}/users`,
      {
        ...userData,
        confirmed: true,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data as StrapiUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

// Hàm lấy danh sách tất cả users (chỉ admin mới có quyền sử dụng)
export async function getAllUsers(
  token?: string,
  filters?: Record<string, unknown>,
  sort?: string[],
): Promise<StrapiUser[]> {
  try {
    // Xây dựng tham số truy vấn
    const params: Record<string, unknown> = {
      populate: ['role'],
    };

    // Thêm filters nếu có
    if (filters) {
      params.filters = filters;
    }

    // Thêm sort nếu có
    if (sort && sort.length > 0) {
      params.sort = sort;
    }

    const response = await axios.get(`${STRAPI_BASE_URL}/users`, {
      headers: {
        Authorization: `Bearer ${token || process.env.STRAPI_API_TOKEN}`,
      },
      params,
    });

    return response.data as StrapiUser[];
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}

// Hàm tìm kiếm người dùng theo từ khóa
export async function searchUsers(
  keyword: string,
  token: string,
): Promise<StrapiUser[]> {
  try {
    // Tạo bộ lọc tìm kiếm
    const filters = {
      $or: [
        { username: { $containsi: keyword } },
        { email: { $containsi: keyword } },
        { fullName: { $containsi: keyword } },
      ],
    };

    // Sử dụng hàm getAllUsers đã có với bộ lọc tìm kiếm
    return getAllUsers(token, filters);
  } catch (error) {
    console.error('Error searching users:', error);
    throw error;
  }
}

// Hàm lấy người dùng theo vai trò
export async function getUsersByRole(
  roleType: string,
  token: string,
): Promise<StrapiUser[]> {
  try {
    const filters = {
      role: {
        type: { $eq: roleType },
      },
    };

    return getAllUsers(token, filters);
  } catch (error) {
    console.error(`Error getting users with role ${roleType}:`, error);
    throw error;
  }
}

// Hàm lấy danh sách các roles
export async function getRoles(token?: string): Promise<StrapiRole[]> {
  try {
    const response = await axios.get(
      `${STRAPI_BASE_URL}/users-permissions/roles`,
      {
        headers: {
          Authorization: `Bearer ${token || process.env.STRAPI_API_TOKEN}`,
        },
      },
    );

    return response.data.roles as StrapiRole[];
  } catch (error) {
    console.error('Error fetching roles:', error);
    throw error;
  }
}

// Hàm cập nhật thông tin người dùng (chỉ admin mới có quyền sử dụng)
export async function updateUser(
  userId: number,
  userData: {
    username?: string;
    email?: string;
    role?: number;
    blocked?: boolean;
    fullName?: string;
    introduce?: string | null;
  },
  token: string,
): Promise<StrapiUser> {
  try {
    const response = await axios.put(
      `${STRAPI_BASE_URL}/users/${userId}`,
      userData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data as StrapiUser;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

// Hàm xóa người dùng (chỉ admin mới có quyền sử dụng)
export async function deleteUser(userId: number, token: string): Promise<void> {
  try {
    await axios.delete(`${STRAPI_BASE_URL}/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
}

// Hàm cập nhật mật khẩu người dùng
export async function updateUserPassword(
  userId: number,
  newPassword: string,
  token: string,
): Promise<void> {
  try {
    await axios.put(
      `${STRAPI_BASE_URL}/users/${userId}`,
      { password: newPassword },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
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
  searchUsers,
  getUsersByRole,
  getRoles,
  updateUser,
  deleteUser,
  updateUserPassword,
};

export default strapiAuthService;
