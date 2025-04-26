import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AdminState } from '@/types/admin';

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
          const response = await fetch('/api/admin/auth/status');
          const data = await response.json();
          
          if (response.ok && data.isAuthenticated) {
            set({ 
              isAuthenticated: true, 
              user: data.user,
              strapiJwt: data.jwt,
              isLoading: false 
            });
            return true;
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
            const serverRole = serverUser.role.type === 'admin' ? 'admin' : 'editor';
            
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
