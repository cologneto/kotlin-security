/**
 * Authentication Hooks
 *
 * Custom hooks encapsulating authentication logic.
 * Promotes code reusability and separation of concerns.
 * Provides clean interface for auth operations.
 *
 * @module hooks/useAuth.ts
 */

import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useRedux';
import {
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectUserRoles,
  selectUsername,
  selectIsAdmin, selectUserEmail,
} from '../store/auth/selectors';
import {
  loginRequest,
  registerRequest,
  logout,
  getCurrentUserRequest,
  changePasswordRequest,
  clearAuthError,
} from '../store/auth/actions';
import {
  LoginCredentials,
  RegisterCredentials,
  ChangePasswordRequest
} from '../types';

/**
 * Hook for authentication operations
 */
export const useAuth = () => {
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const roles = useAppSelector(selectUserRoles);
  const username = useAppSelector(selectUsername);
  const isAdmin = useAppSelector(selectIsAdmin);
  const email = useAppSelector(selectUserEmail);

  const login = useCallback(
    (credentials: LoginCredentials) => {
      dispatch(loginRequest(credentials));
    },
    [dispatch]
  );

  const register = useCallback(
    (credentials: RegisterCredentials) => {
      dispatch(registerRequest(credentials));
    },
    [dispatch]
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const fetchCurrentUser = useCallback(() => {
    dispatch(getCurrentUserRequest());
  }, [dispatch]);

  const changePassword = useCallback(
    (request: ChangePasswordRequest) => {
      dispatch(changePasswordRequest(request));
    },
    [dispatch]
  );

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const hasRole = useCallback(
    (role: string) => roles.includes(role),
    [roles]
  );

  const hasAnyRole = useCallback(
    (...roleList: string[]) => roleList.some(role => roles.includes(role)),
    [roles]
  );

  return {
    isAuthenticated,
    loading,
    error,
    roles,
    username,
    email,
    isAdmin,
    login,
    register,
    logout: handleLogout,
    fetchCurrentUser,
    changePassword,
    clearError,
    hasRole,
    hasAnyRole,
  };
};

