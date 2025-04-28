export interface AdminUser {
  username: string;
  password?: string;
  role: 'admin' | 'editor' | 'collaborator' | string;
  name: string;
  email: string;
  id?: number;
  documentId?: string;
  fullName?: string;
  introduce?: string | null;
}

export interface StrapiRole {
  id: number;
  documentId: string;
  name: string;
  description: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  nb_users?: number;
}

export interface StrapiUser {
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
  role: StrapiRole;
  fullName?: string;
  introduce?: string | null;
}

export interface StrapiAuthResponse {
  user: AdminUser;
  jwt: string;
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
  isLoading: boolean;
  strapiJwt?: string;
  initialize: () => void;
  setLoading: (isLoading: boolean) => void;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
  verifyUserRole: () => Promise<boolean>;
  updateUser: (updatedUser: Partial<AdminUser>) => void;
}
