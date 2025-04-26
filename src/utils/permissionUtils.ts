import useAdminStore from '@/store/useAdminStore';

/**
 * Check if the current user has admin or editor role
 * @returns {boolean} True if user is admin or editor
 */
export const isAdminOrEditor = (): boolean => {
  const user = useAdminStore.getState().user;
  return user?.role === 'admin' || user?.role === 'editor';
};

/**
 * Check if the current user is an admin
 * @returns {boolean} True if user is admin
 */
export const isAdmin = (): boolean => {
  const user = useAdminStore.getState().user;
  return user?.role === 'admin';
};

/**
 * Check if the current user is a collaborator
 * @returns {boolean} True if user is collaborator
 */
export const isCollaborator = (): boolean => {
  const user = useAdminStore.getState().user;
  return user?.role === 'collaborator';
};
