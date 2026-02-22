/**
 * User Management Service
 *
 * Service for user management operations.
 * Follows the Single Responsibility Principle.
 * Encapsulates all user-related API calls.
 *
 * @module services/user.service
 */

import { httpService } from './http.service';
import { API_ENDPOINTS } from '../config/api.config';
import {
  User,
  Role,
  UserListResponse,
  PermissionCheckResponse,
} from '../types';

class UserService {
  /**
   * Fetch all users (admin only)
   * @returns List of all users
   */
  async getAllUsers(): Promise<UserListResponse> {
    return await httpService.get<UserListResponse>(
      API_ENDPOINTS.USERS.BASE
    );
  }

  /**
   * Fetch user by ID
   * @param id - User ID
   * @returns User details
   */
  async getUserById(id: number): Promise<User> {
    return await httpService.get<User>(
      API_ENDPOINTS.USERS.GET_BY_ID(id)
    );
  }

  /**
   * Fetch user by username
   * @param username - Username
   * @returns User details
   */
  async getUserByUsername(username: string): Promise<User> {
    return await httpService.get<User>(
      API_ENDPOINTS.USERS.GET_BY_USERNAME(username)
    );
  }

  /**
   * Get all roles assigned to a user
   * @param userId - User ID
   * @returns Array of roles
   */
  async getUserRoles(userId: number): Promise<Role[]> {
    return await httpService.get<Role[]>(
      API_ENDPOINTS.USERS.GET_ROLES(userId)
    );
  }

  /**
   * Check if user has specific permission
   * @param userId - User ID
   * @param permission - Permission name
   * @returns Permission check result
   */
  async checkUserPermission(
    userId: number,
    permission: string
  ): Promise<PermissionCheckResponse> {
    return await httpService.get<PermissionCheckResponse>(
      API_ENDPOINTS.USERS.CHECK_PERMISSION(userId, permission)
    );
  }

  /**
   * Assign role to user (admin only)
   * @param userId - User ID
   * @param roleId - Role ID
   * @returns Updated user with new role
   */
  async assignRoleToUser(userId: number, roleId: number): Promise<User> {
    return await httpService.put<User>(
      API_ENDPOINTS.USERS.ASSIGN_ROLE(userId, roleId)
    );
  }

  /**
   * Remove role from user (admin only)
   * @param userId - User ID
   * @param roleId - Role ID
   * @returns Updated user with role removed
   */
  async removeRoleFromUser(userId: number, roleId: number): Promise<User> {
    return await httpService.delete<User>(
      API_ENDPOINTS.USERS.REMOVE_ROLE(userId, roleId)
    );
  }

  /**
   * Activate user account (admin only)
   * @param userId - User ID
   * @returns Updated user with active status
   */
  async activateUser(userId: number): Promise<User> {
    return await httpService.put<User>(
      API_ENDPOINTS.USERS.ACTIVATE(userId)
    );
  }

  /**
   * Deactivate user account (admin only)
   * @param userId - User ID
   * @returns Updated user with inactive status
   */
  async deactivateUser(userId: number): Promise<User> {
    return await httpService.put<User>(
      API_ENDPOINTS.USERS.DEACTIVATE(userId)
    );
  }

  /**
   * Delete user (admin only)
   * @param userId - User ID
   * @returns Success message
   */
  async deleteUser(userId: number): Promise<{ message: string }> {
    return await httpService.delete<{ message: string }>(
      API_ENDPOINTS.USERS.DELETE(userId)
    );
  }
}

// Export singleton instance
export const userService = new UserService();

