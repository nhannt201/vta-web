import jwt from 'jsonwebtoken';
import { AdminUser } from '@/types/admin';

// Admin user information moved to API route handlers
// This keeps sensitive data on the server side only

// JWT secret key - in production, this would be an environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'vietnam-tickets-admin-secret-key';


/**
 * Generate JWT token for authenticated user
 * @param user - Admin user object
 * @returns JWT token
 */
export const generateAuthToken = (user: AdminUser): string => {
  // Create payload with necessary user info (but exclude password)
  const { password, ...userWithoutPassword } = user;
  
  // Sign token with secret key and set expiration
  return jwt.sign(userWithoutPassword, JWT_SECRET, {
    expiresIn: '7d', // 7 days
  });
}

/**
 * Verify JWT token and get user data
 * @param token - JWT token
 * @returns User data if token is valid, null otherwise
 */
export const verifyAuthToken = async (token: string): Promise<Omit<AdminUser, 'password'> | null> => {
  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET) as Omit<AdminUser, 'password'>;
    
    // In a production environment, you'd verify against your database or user store
    // Since we moved user data to the API routes, we'll just return the decoded token
    return decoded;
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}
