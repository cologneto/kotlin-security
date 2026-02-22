/**
 * Authentication Redux Actions
 *
 * Follows the Flux Standard Action pattern.
 * Actions are dispatched by sagas and consumed by reducers.
 * Separates action creators from business logic (handled in sagas).
 *
 * @module store/auth/actions
 */

import {
  LoginCredentials,
  RegisterCredentials,
  ChangePasswordRequest,
  AuthResponse,
  CurrentUserResponse,
  ActionError
} from '../../types';

// Action type constants
export const AUTH_ACTIONS = {
  // Login
  LOGIN_REQUEST: 'AUTH_LOGIN_REQUEST',
  LOGIN_SUCCESS: 'AUTH_LOGIN_SUCCESS',
  LOGIN_FAILURE: 'AUTH_LOGIN_FAILURE',

  // Register
  REGISTER_REQUEST: 'AUTH_REGISTER_REQUEST',
  REGISTER_SUCCESS: 'AUTH_REGISTER_SUCCESS',
  REGISTER_FAILURE: 'AUTH_REGISTER_FAILURE',

  // Get Current User
  GET_CURRENT_USER_REQUEST: 'AUTH_GET_CURRENT_USER_REQUEST',
  GET_CURRENT_USER_SUCCESS: 'AUTH_GET_CURRENT_USER_SUCCESS',
  GET_CURRENT_USER_FAILURE: 'AUTH_GET_CURRENT_USER_FAILURE',

  // Change Password
  CHANGE_PASSWORD_REQUEST: 'AUTH_CHANGE_PASSWORD_REQUEST',
  CHANGE_PASSWORD_SUCCESS: 'AUTH_CHANGE_PASSWORD_SUCCESS',
  CHANGE_PASSWORD_FAILURE: 'AUTH_CHANGE_PASSWORD_FAILURE',

  // Refresh Token
  REFRESH_TOKEN_REQUEST: 'AUTH_REFRESH_TOKEN_REQUEST',
  REFRESH_TOKEN_SUCCESS: 'AUTH_REFRESH_TOKEN_SUCCESS',
  REFRESH_TOKEN_FAILURE: 'AUTH_REFRESH_TOKEN_FAILURE',

  // Logout
  LOGOUT: 'AUTH_LOGOUT',

  // Clear Error
  CLEAR_ERROR: 'AUTH_CLEAR_ERROR',
} as const;

// ============================================================================
// Login Actions
// ============================================================================

export const loginRequest = (credentials: LoginCredentials) => ({
  type: AUTH_ACTIONS.LOGIN_REQUEST,
  payload: credentials,
});

export const loginSuccess = (data: AuthResponse) => ({
  type: AUTH_ACTIONS.LOGIN_SUCCESS,
  payload: data,
});

export const loginFailure = (error: ActionError) => ({
  type: AUTH_ACTIONS.LOGIN_FAILURE,
  payload: error,
});

// ============================================================================
// Register Actions
// ============================================================================

export const registerRequest = (credentials: RegisterCredentials) => ({
  type: AUTH_ACTIONS.REGISTER_REQUEST,
  payload: credentials,
});

export const registerSuccess = (data: AuthResponse) => ({
  type: AUTH_ACTIONS.REGISTER_SUCCESS,
  payload: data,
});

export const registerFailure = (error: ActionError) => ({
  type: AUTH_ACTIONS.REGISTER_FAILURE,
  payload: error,
});

// ============================================================================
// Current User Actions
// ============================================================================

export const getCurrentUserRequest = () => ({
  type: AUTH_ACTIONS.GET_CURRENT_USER_REQUEST,
});

export const getCurrentUserSuccess = (data: CurrentUserResponse) => ({
  type: AUTH_ACTIONS.GET_CURRENT_USER_SUCCESS,
  payload: data,
});

export const getCurrentUserFailure = (error: ActionError) => ({
  type: AUTH_ACTIONS.GET_CURRENT_USER_FAILURE,
  payload: error,
});

// ============================================================================
// Change Password Actions
// ============================================================================

export const changePasswordRequest = (request: ChangePasswordRequest) => ({
  type: AUTH_ACTIONS.CHANGE_PASSWORD_REQUEST,
  payload: request,
});

export const changePasswordSuccess = (message: string) => ({
  type: AUTH_ACTIONS.CHANGE_PASSWORD_SUCCESS,
  payload: message,
});

export const changePasswordFailure = (error: ActionError) => ({
  type: AUTH_ACTIONS.CHANGE_PASSWORD_FAILURE,
  payload: error,
});

// ============================================================================
// Refresh Token Actions
// ============================================================================

export const refreshTokenRequest = () => ({
  type: AUTH_ACTIONS.REFRESH_TOKEN_REQUEST,
});

export const refreshTokenSuccess = (data: AuthResponse) => ({
  type: AUTH_ACTIONS.REFRESH_TOKEN_SUCCESS,
  payload: data,
});

export const refreshTokenFailure = (error: ActionError) => ({
  type: AUTH_ACTIONS.REFRESH_TOKEN_FAILURE,
  payload: error,
});

// ============================================================================
// Logout Actions
// ============================================================================

export const logout = () => ({
  type: AUTH_ACTIONS.LOGOUT,
});

// ============================================================================
// Error Handling Actions
// ============================================================================

export const clearAuthError = () => ({
  type: AUTH_ACTIONS.CLEAR_ERROR,
});

