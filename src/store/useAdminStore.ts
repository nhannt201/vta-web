import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AdminState, AdminUser } from '@/types/admin';

const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      strapiJwt: undefined,
      isInitialized: false,
      isLoading: false,

      // Initialize the store
      initialize: () => {
        set({ isInitialized: true });
      },

      // Set loading state
      setLoading: (isLoading: boolean) => {
        set({ isLoading });
      },

      // Login function
      login: async (username: string, password: string) => {
        set({ isLoading: true });
        
        try {
          // Call the server-side authentication API
          const response = await fetch('/api/admin/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
          });
          
          const data = await response.json();
          
          if (response.ok && data.success) {
            set({ 
              isAuthenticated: true, 
              user: data.user,
              strapiJwt: data.jwt,
              isLoading: false 
            });
            return true;
          } else {
            set({ isLoading: false });
            return false;
          }
        } catch (error) {
          console.error('Login error:', error);
          set({ isLoading: false });
          return false;
        }
      },
      
      // Logout function
      logout: async () => {
        set({ isLoading: true });
        
        try {
          // Call the server-side logout API
          await fetch('/api/admin/auth/logout', {
            method: 'POST',
          });
          
          set({ isAuthenticated: false, user: null, strapiJwt: undefined, isLoading: false });
        } catch (error) {
          console.error('Logout error:', error);
          set({ isLoading: false });
        }
      },

      // Check authentication status
      checkAuth: async () => {
        set({ isLoading: true });
        
        try {
          // Kiểm tra trạng thái xác thực từ server
          const response = await fetch('/api/admin/auth/status');
          const data = await response.json();
          
          if (response.ok && data.isAuthenticated) {
            // Lấy thông tin người dùng mới nhất từ Strapi
            try {
              const userResponse = await fetch('/api/admin/users/me');
              const userData = await userResponse.json();
              
              if (userResponse.ok && userData.success) {
                // Cập nhật thông tin người dùng với dữ liệu mới nhất
                const serverUser = userData.user;
                // Ensure role is either 'admin' or 'editor'
                const serverRole: 'admin' | 'editor' = serverUser.role?.type === 'admin' ? 'admin' : 'editor';
                
                // Tạo đối tượng user với thông tin đầy đủ và mới nhất
                const updatedUser = {
                  id: serverUser.id,
                  documentId: serverUser.documentId,
                  username: serverUser.username,
                  password: '', // Không lưu trữ mật khẩu
                  role: serverRole,
                  name: serverUser.username,
                  email: serverUser.email,
                  fullName: serverUser.fullName,
                  introduce: serverUser.introduce
                };
                
                set({ 
                  isAuthenticated: true, 
                  user: updatedUser,
                  strapiJwt: data.jwt,
                  isLoading: false 
                });
                return true;
              }
              // Return false here to ensure boolean return
              set({ isLoading: false });
              return false;
            } catch (userError) {
              console.error('Error fetching updated user data:', userError);
              // Make sure the data.user has the correct type
              if (data.user && typeof data.user.role === 'string') {
                // Ensure role is either 'admin' or 'editor'
                const role: 'admin' | 'editor' = data.user.role === 'admin' ? 'admin' : 'editor';
                const safeUser = {
                  ...data.user,
                  role
                };
                
                set({ 
                  isAuthenticated: true, 
                  user: safeUser,
                  strapiJwt: data.jwt,
                  isLoading: false 
                });
                return true;
              }
              // Return false if user data is invalid
              set({ isAuthenticated: false, user: null, strapiJwt: undefined, isLoading: false });
              return false;
            }
          } else {
            set({ isAuthenticated: false, user: null, strapiJwt: undefined, isLoading: false });
            return false;
          }
        } catch (error) {
          console.error('Auth check error:', error);
          set({ isAuthenticated: false, user: null, strapiJwt: undefined, isLoading: false });
          return false;
        }
      },

      // Kiểm tra vai trò người dùng hiện tại từ server
      verifyUserRole: async () => {
        const currentUser = useAdminStore.getState().user;
        
        if (!currentUser) {
          return false;
        }
        
        try {
          const response = await fetch('/api/admin/users/me');
          const data = await response.json();
          
          if (!response.ok || !data.success) {
            // Nếu API trả về lỗi, thực hiện đăng xuất
            console.error('Error verifying user role:', data.message);
            
            // Đăng xuất người dùng
            useAdminStore.getState().logout();
            return false;
          }
          
          // Lấy dữ liệu người dùng mới và so sánh vai trò
          const serverUser = data.user;
          
          if (serverUser && serverUser.role) {
            // Chuyển đổi vai trò từ Strapi sang định dạng của ứng dụng
            const serverRole: 'admin' | 'editor' = serverUser.role.type === 'admin' ? 'admin' : 'editor';
            
            // Nếu vai trò không khớp với vai trò hiện tại
            if (serverRole !== currentUser.role) {
              console.log('User role changed from', currentUser.role, 'to', serverRole);
              
              // Cập nhật user trong store với vai trò mới
              set({
                user: {
                  ...currentUser,
                  role: serverRole
                }
              });
              
              // Trả về false nếu vai trò đã thay đổi, yêu cầu ứng dụng thực hiện xử lý thêm
              return false;
            }
            
            // Trả về true nếu vai trò không thay đổi
            return true;
          }
          
          return false;
        } catch (error) {
          console.error('Error in verifyUserRole:', error);
          return false;
        }
      },

      // Cập nhật thông tin người dùng trong store
      updateUser: (updatedUser: Partial<AdminUser>) => {
        set((state) => {
          if (!state.user) {
            return { user: null }; // Return unchanged state if no user exists
          }
          
          // Merge the existing user with updated fields
          return {
            user: {
              ...state.user,
              ...updatedUser
            }
          };
        });
      }
    }),
    {
      name: 'admin-store',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        strapiJwt: state.strapiJwt,
        isInitialized: state.isInitialized,
      }),
    }
  )
);

export default useAdminStore;
