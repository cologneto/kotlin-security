/**
 * API Configuration Module
 *
 * Centralized configuration for API endpoints and HTTP client setup.
 * This follows the Single Responsibility Principle by handling all API-related configuration.
 *
 * @module config/api.config
 */

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  // Authentication endpoints
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    ME: `${API_BASE_URL}/auth/me`,
    CHANGE_PASSWORD: `${API_BASE_URL}/auth/change-password`,
    REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh`,
  },

  // User management endpoints
  USERS: {
    BASE: `${API_BASE_URL}/users`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/users/${id}`,
    GET_BY_USERNAME: (username: string) => `${API_BASE_URL}/users/username/${username}`,
    GET_ROLES: (userId: number) => `${API_BASE_URL}/users/${userId}/roles`,
    CHECK_PERMISSION: (userId: number, permission: string) =>
      `${API_BASE_URL}/users/${userId}/permissions/${permission}`,
    ASSIGN_ROLE: (userId: number, roleId: number) =>
      `${API_BASE_URL}/users/${userId}/roles/${roleId}`,
    REMOVE_ROLE: (userId: number, roleId: number) =>
      `${API_BASE_URL}/users/${userId}/roles/${roleId}`,
    ACTIVATE: (id: number) => `${API_BASE_URL}/users/${id}/activate`,
    DEACTIVATE: (id: number) => `${API_BASE_URL}/users/${id}/deactivate`,
    DELETE: (id: number) => `${API_BASE_URL}/users/${id}`,
  },

  // Role management endpoints
  ROLES: {
    BASE: `${API_BASE_URL}/roles`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/roles/${id}`,
  },

  // Permission endpoints
  PERMISSIONS: {
    BASE: `${API_BASE_URL}/permissions`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/permissions/${id}`,
  },
};

// HTTP timeout configuration
export const HTTP_CONFIG = {
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
};

// Token configuration
export const TOKEN_CONFIG = {
  TOKEN_KEY: 'auth_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
  USER_KEY: 'current_user',
};

