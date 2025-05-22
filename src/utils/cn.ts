import { clsx, type ClassValue } from 'clsx';

/**
 * Utility function to conditionally join CSS class names together
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(...inputs);
}
