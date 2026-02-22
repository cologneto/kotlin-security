/**
 * Authentication Service
 *
 * Business logic layer for authentication operations.
 * Follows the Facade pattern to provide a clean interface for Redux sagas.
 * Responsible for: login, register, logout, password change, token refresh.
 *
 * @module services/auth.service
 */

import { httpService } from './http.service';
import {
  API_ENDPOINTS,
  TOKEN_CONFIG
} from '../config/api.config';
import {
  LoginCredentials,
  RegisterCredentials,
  AuthResponse,
  ChangePasswordRequest,
  CurrentUserResponse,
} from '../types';

class AuthService {
  /**
   * Authenticate user with credentials
   * @param credentials - User login credentials
   * @returns Authentication response with token
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await httpService.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    if (response) {
      this.storeAuthData(response);
    }

    return response;
  }

  /**
   * Register new user account
   * @param credentials - User registration credentials
   * @returns Authentication response with token
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await httpService.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      credentials
    );

    if (response) {
      this.storeAuthData(response);
    }

    return response;
  }

  /**
   * Fetch current authenticated user information
   * @returns Current user details
   */
  async getCurrentUser(): Promise<CurrentUserResponse> {
    return await httpService.get<CurrentUserResponse>(
      API_ENDPOINTS.AUTH.ME
    );
  }

  /**
   * Change user password
   * @param request - Current and new password
   * @returns Success message
   */
  async changePassword(request: ChangePasswordRequest): Promise<{ message: string }> {
    return await httpService.post<{ message: string }>(
      API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
      request
    );
  }

  /**
   * Refresh authentication token
   * @returns New authentication response
   */
  async refreshToken(): Promise<AuthResponse> {
    const response = await httpService.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REFRESH_TOKEN
    );

    if (response) {
      this.storeAuthData(response);
    }

    return response;
  }

  /**
   * Logout current user
   */
  logout(): void {
    this.clearAuthData();
    httpService.clearStorage();
  }

  /**
   * Store authentication data in localStorage
   * @param auth - Authentication response
   */
  private storeAuthData(auth: AuthResponse): void {
    localStorage.setItem(TOKEN_CONFIG.TOKEN_KEY, auth.token);
    localStorage.setItem(
      TOKEN_CONFIG.USER_KEY,
      JSON.stringify({
        username: auth.username,
        email: auth.email,
        roles: auth.roles,
      })
    );
  }

  /**
   * Clear authentication data from localStorage
   */
  private clearAuthData(): void {
    localStorage.removeItem(TOKEN_CONFIG.TOKEN_KEY);
    localStorage.removeItem(TOKEN_CONFIG.USER_KEY);
  }

  /**
   * Get stored authentication token
   * @returns Token string or null
   */
  getToken(): string | null {
    return localStorage.getItem(TOKEN_CONFIG.TOKEN_KEY);
  }

  /**
   * Check if user is authenticated
   * @returns True if token exists, false otherwise
   */
  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }

  /**
   * Get stored user information
   * @returns User object or null
   */
  getStoredUser(): any | null {
    const userJson = localStorage.getItem(TOKEN_CONFIG.USER_KEY);
    if (!userJson) return null;

    try {
      return JSON.parse(userJson);
    } catch (error) {
      console.error('Error parsing stored user:', error);
      return null;
    }
  }

  /**
   * Check if user has specific role
   * @param role - Role name to check
   * @returns True if user has role
   */
  hasRole(role: string): boolean {
    const user = this.getStoredUser();
    return user?.roles?.includes(role) ?? false;
  }

  /**
   * Check if user has any of the specified roles
   * @param roles - Array of roles to check
   * @returns True if user has at least one role
   */
  hasAnyRole(...roles: string[]): boolean {
    const user = this.getStoredUser();
    return roles.some(role => user?.roles?.includes(role)) ?? false;
  }
}

// Export singleton instance
export const authService = new AuthService();

