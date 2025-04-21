'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AdminState, AdminUser } from '@/types/admin';

// Mock admin user
const mockAdminUser: AdminUser = {
  username: 'admin',
  password: 'admin',
  role: 'admin',
  name: 'Admin User',
  email: 'admin@vietnametickets.com'
};

const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      isInitialized: false,

      // Initialize the store
      initialize: () => {
        set({ isInitialized: true });
      },

      // Login function
      login: (username: string, password: string) => {
        // Simple mock authentication
        if (username === mockAdminUser.username && password === mockAdminUser.password) {
          const { password, ...userWithoutPassword } = mockAdminUser;
          set({ 
            isAuthenticated: true, 
            user: userWithoutPassword as AdminUser, 
          });
          return true;
        }
        return false;
      },

      // Logout function
      logout: () => {
        set({ isAuthenticated: false, user: null });
      },
    }),
    {
      name: 'admin-auth-storage',
    }
  )
);

export default useAdminStore;
