/**
 * Authentication Redux Selectors
 *
 * Encapsulates state shape knowledge.
 * Provides a single point to modify state access logic.
 * Follows the Facade pattern for accessing auth state.
 *
 * @module store/auth/selectors
 */

import { RootState } from '../rootReducer';

/**
 * Select entire auth state
 */
export const selectAuthState = (state: RootState) => state.auth;

/**
 * Select auth data (token, user info)
 */
export const selectAuthData = (state: RootState) => state.auth.data;

/**
 * Select current user information
 */
export const selectCurrentUser = (state: RootState) => state.auth.currentUser;

/**
 * Select loading state
 */
export const selectAuthLoading = (state: RootState) => state.auth.loading;

/**
 * Select error message
 */
export const selectAuthError = (state: RootState) => state.auth.error;

/**
 * Select success state
 */
export const selectAuthSuccess = (state: RootState) => state.auth.success;

/**
 * Select authentication status
 */
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;

/**
 * Select current user's token
 */
export const selectToken = (state: RootState) => state.auth.data?.token;

/**
 * Select current user's roles
 */
export const selectUserRoles = (state: RootState) => state.auth.data?.roles || [];

/**
 * Select current user's username
 */
export const selectUsername = (state: RootState) => state.auth.data?.username;

/**
 * Select current user's email
 */
export const selectUserEmail = (state: RootState) => state.auth.data?.email;

/**
 * Select password change success state
 */
export const selectPasswordChangeSuccess = (state: RootState) =>
  state.auth.passwordChangeSuccess;

/**
 * Check if user has specific role
 */
export const selectHasRole = (role: string) => (state: RootState): boolean => {
  const roles = selectUserRoles(state);
  return roles.includes(role);
};

/**
 * Check if user has any of the specified roles
 */
export const selectHasAnyRole = (...roles: string[]) => (state: RootState): boolean => {
  const userRoles = selectUserRoles(state);
  return roles.some(role => userRoles.includes(role));
};

/**
 * Check if user is admin
 */
export const selectIsAdmin = (state: RootState): boolean => {
  return selectHasRole('ROLE_ADMIN')(state);
};

/**
 * Get combined auth loading and error state
 */
export const selectAuthWithStatus = (state: RootState) => ({
  data: selectAuthData(state),
  loading: selectAuthLoading(state),
  error: selectAuthError(state),
  isAuthenticated: selectIsAuthenticated(state),
});

