
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AdminState } from '@/types/admin';

const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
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
          
          set({ isAuthenticated: false, user: null, isLoading: false });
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
              isLoading: false 
            });
            return true;
          } else {
            set({ isAuthenticated: false, user: null, isLoading: false });
            return false;
          }
        } catch (error) {
          console.error('Auth check error:', error);
          set({ isAuthenticated: false, user: null, isLoading: false });
          return false;
        }
      }
    }),
    {
      name: 'admin-auth-storage',
    }
  )
);

export default useAdminStore;
