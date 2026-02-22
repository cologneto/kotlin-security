/**
 * Type Definitions Module
 *
 * Central location for all TypeScript interfaces and types used throughout the application.
 * This follows DRY principle and ensures type safety across the entire codebase.
 *
 * @module types/index
 */

// ============================================================================
// Authentication Types
// ============================================================================

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  email: string;
  confirmPassword: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  email: string;
  roles: string[];
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface CurrentUserResponse {
  username: string;
  authorities: string[];
}

// ============================================================================
// User Types
// ============================================================================

export interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
  roles: Role[];
  lastLoginAt?: string;
  createdAt?: string;
}

export interface UserListResponse extends Array<User> {}

// ============================================================================
// Role Types
// ============================================================================

export interface Role {
  id: number;
  name: string;
  description?: string;
  permissions: Permission[];
}

export interface RoleListResponse extends Array<Role> {}

// ============================================================================
// Permission Types
// ============================================================================

export interface Permission {
  id: number;
  name: string;
  description?: string;
}

export interface PermissionCheckResponse {
  hasPermission: boolean;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  success: boolean;
  timestamp?: string;
}

export interface ApiErrorResponse {
  error?: string;
  message: string;
  status: number;
  timestamp?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

// ============================================================================
// Request/Response DTOs
// ============================================================================

export interface AuthRequest {
  username: string;
  password: string;
}

export interface PermissionResponse {
  id: number;
  name: string;
  description: string;
}

export interface RolePermissionAssignmentRequest {
  roleId: number;
  permissionId: number;
}

// ============================================================================
// State/Store Types
// ============================================================================

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  success: boolean;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  totalElements: number;
}

// ============================================================================
// Action Payload Types
// ============================================================================

export interface ActionError {
  message: string;
  statusCode?: number;
}

