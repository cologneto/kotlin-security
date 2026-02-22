/**
 * User Management Redux Selectors
 *
 * Encapsulates user state access logic.
 * Provides a clean interface for accessing user data.
 * Centralizes state shape knowledge.
 *
 * @module store/user/selectors
 */

import { RootState } from '../rootReducer';

/**
 * Select entire user state
 */
export const selectUserState = (state: RootState) => state.user;

/**
 * Select all users
 */
export const selectAllUsers = (state: RootState) => state.user.users;

/**
 * Select selected user
 */
export const selectSelectedUser = (state: RootState) => state.user.selectedUser;

/**
 * Select loading state
 */
export const selectUserLoading = (state: RootState) => state.user.loading;

/**
 * Select operation loading state (for role/status changes)
 */
export const selectUserOperationLoading = (state: RootState) =>
  state.user.operationLoading;

/**
 * Select error message
 */
export const selectUserError = (state: RootState) => state.user.error;

/**
 * Select success state
 */
export const selectUserSuccess = (state: RootState) => state.user.success;

/**
 * Select user count
 */
export const selectUserCount = (state: RootState) => state.user.users.length;

/**
 * Select user by ID from state
 */
export const selectUserById = (userId: number) => (state: RootState) => {
  return state.user.users.find(u => u.id === userId) || null;
};

/**
 * Select active users
 */
export const selectActiveUsers = (state: RootState) =>
  state.user.users.filter(u => u.isActive);

/**
 * Select inactive users
 */
export const selectInactiveUsers = (state: RootState) =>
  state.user.users.filter(u => !u.isActive);

/**
 * Select users with specific role
 */
export const selectUsersByRole = (role: string) => (state: RootState) =>
  state.user.users.filter(u => u.roles.some(r => r.name === role));

/**
 * Select admin users
 */
export const selectAdminUsers = (state: RootState) =>
  state.user.users.filter(u => u.roles.some(r => r.name === 'ROLE_ADMIN'));

/**
 * Get combined user loading and error state
 */
export const selectUserWithStatus = (state: RootState) => ({
  users: selectAllUsers(state),
  selectedUser: selectSelectedUser(state),
  loading: selectUserLoading(state),
  operationLoading: selectUserOperationLoading(state),
  error: selectUserError(state),
});

