export interface AdminUser {
  username: string;
  password: string;
  role: 'admin' | 'editor';
  name: string;
  email: string;
}

export interface AdminMenuItem {
  id: string;
  title: string;
  icon?: string;
  path: string;
  children?: AdminMenuItem[];
  permissions?: string[];
}

export interface AdminLoginFormData {
  username: string;
  password: string;
  remember?: boolean;
}

export interface AdminState {
  isAuthenticated: boolean;
  user: AdminUser | null;
  isInitialized: boolean;
  initialize: () => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}
