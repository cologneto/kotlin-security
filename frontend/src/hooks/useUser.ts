/**
 * User Management Hooks
 *
 * Custom hooks for user management operations.
 * Encapsulates user-related business logic.
 * Provides clean interface for user management.
 *
 * @module hooks/useUser.ts
 */

import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useRedux';
import {
  selectAllUsers,
  selectSelectedUser,
  selectUserLoading,
  selectUserOperationLoading,
  selectUserError,
} from '../store/user/selectors';
import {
  fetchUsersRequest,
  fetchUserByIdRequest,
  fetchUserByUsernameRequest,
  assignRoleRequest,
  removeRoleRequest,
  activateUserRequest,
  deactivateUserRequest,
  deleteUserRequest,
  clearUserError,
  clearSelectedUser,
} from '../store/user/actions';

/**
 * Hook for user management operations
 */
export const useUser = () => {
  const dispatch = useAppDispatch();

  const users = useAppSelector(selectAllUsers);
  const selectedUser = useAppSelector(selectSelectedUser);
  const loading = useAppSelector(selectUserLoading);
  const operationLoading = useAppSelector(selectUserOperationLoading);
  const error = useAppSelector(selectUserError);

  const fetchUsers = useCallback(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  const fetchUserById = useCallback((id: number) => {
    dispatch(fetchUserByIdRequest(id));
  }, [dispatch]);

  const fetchUserByUsername = useCallback((username: string) => {
    dispatch(fetchUserByUsernameRequest(username));
  }, [dispatch]);

  const assignRole = useCallback((userId: number, roleId: number) => {
    dispatch(assignRoleRequest(userId, roleId));
  }, [dispatch]);

  const removeRole = useCallback((userId: number, roleId: number) => {
    dispatch(removeRoleRequest(userId, roleId));
  }, [dispatch]);

  const activateUser = useCallback((userId: number) => {
    dispatch(activateUserRequest(userId));
  }, [dispatch]);

  const deactivateUser = useCallback((userId: number) => {
    dispatch(deactivateUserRequest(userId));
  }, [dispatch]);

  const deleteUser = useCallback((userId: number) => {
    dispatch(deleteUserRequest(userId));
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch(clearUserError());
  }, [dispatch]);

  const clearSelected = useCallback(() => {
    dispatch(clearSelectedUser());
  }, [dispatch]);

  return {
    users,
    selectedUser,
    loading,
    operationLoading,
    error,
    fetchUsers,
    fetchUserById,
    fetchUserByUsername,
    assignRole,
    removeRole,
    activateUser,
    deactivateUser,
    deleteUser,
    clearError,
    clearSelected,
  };
};

