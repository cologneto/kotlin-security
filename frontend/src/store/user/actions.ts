/**
 * User Management Redux Actions
 *
 * Actions for user management operations.
 * Follows Flux Standard Action pattern.
 * Decouples action creation from business logic.
 *
 * @module store/user/actions
 */

import { User, ActionError } from '../../types';

export const USER_ACTIONS = {
  // Fetch all users
  FETCH_USERS_REQUEST: 'USER_FETCH_USERS_REQUEST',
  FETCH_USERS_SUCCESS: 'USER_FETCH_USERS_SUCCESS',
  FETCH_USERS_FAILURE: 'USER_FETCH_USERS_FAILURE',

  // Fetch user by ID
  FETCH_USER_BY_ID_REQUEST: 'USER_FETCH_USER_BY_ID_REQUEST',
  FETCH_USER_BY_ID_SUCCESS: 'USER_FETCH_USER_BY_ID_SUCCESS',
  FETCH_USER_BY_ID_FAILURE: 'USER_FETCH_USER_BY_ID_FAILURE',

  // Fetch user by username
  FETCH_USER_BY_USERNAME_REQUEST: 'USER_FETCH_USER_BY_USERNAME_REQUEST',
  FETCH_USER_BY_USERNAME_SUCCESS: 'USER_FETCH_USER_BY_USERNAME_SUCCESS',
  FETCH_USER_BY_USERNAME_FAILURE: 'USER_FETCH_USER_BY_USERNAME_FAILURE',

  // Assign role
  ASSIGN_ROLE_REQUEST: 'USER_ASSIGN_ROLE_REQUEST',
  ASSIGN_ROLE_SUCCESS: 'USER_ASSIGN_ROLE_SUCCESS',
  ASSIGN_ROLE_FAILURE: 'USER_ASSIGN_ROLE_FAILURE',

  // Remove role
  REMOVE_ROLE_REQUEST: 'USER_REMOVE_ROLE_REQUEST',
  REMOVE_ROLE_SUCCESS: 'USER_REMOVE_ROLE_SUCCESS',
  REMOVE_ROLE_FAILURE: 'USER_REMOVE_ROLE_FAILURE',

  // Activate/Deactivate user
  ACTIVATE_USER_REQUEST: 'USER_ACTIVATE_USER_REQUEST',
  ACTIVATE_USER_SUCCESS: 'USER_ACTIVATE_USER_SUCCESS',
  ACTIVATE_USER_FAILURE: 'USER_ACTIVATE_USER_FAILURE',

  DEACTIVATE_USER_REQUEST: 'USER_DEACTIVATE_USER_REQUEST',
  DEACTIVATE_USER_SUCCESS: 'USER_DEACTIVATE_USER_SUCCESS',
  DEACTIVATE_USER_FAILURE: 'USER_DEACTIVATE_USER_FAILURE',

  // Delete user
  DELETE_USER_REQUEST: 'USER_DELETE_USER_REQUEST',
  DELETE_USER_SUCCESS: 'USER_DELETE_USER_SUCCESS',
  DELETE_USER_FAILURE: 'USER_DELETE_USER_FAILURE',

  // Clear error
  CLEAR_ERROR: 'USER_CLEAR_ERROR',

  // Clear selected user
  CLEAR_SELECTED_USER: 'USER_CLEAR_SELECTED_USER',
} as const;

// ============================================================================
// Fetch Users Actions
// ============================================================================

export const fetchUsersRequest = () => ({
  type: USER_ACTIONS.FETCH_USERS_REQUEST,
});

export const fetchUsersSuccess = (users: User[]) => ({
  type: USER_ACTIONS.FETCH_USERS_SUCCESS,
  payload: users,
});

export const fetchUsersFailure = (error: ActionError) => ({
  type: USER_ACTIONS.FETCH_USERS_FAILURE,
  payload: error,
});

// ============================================================================
// Fetch User by ID Actions
// ============================================================================

export const fetchUserByIdRequest = (id: number) => ({
  type: USER_ACTIONS.FETCH_USER_BY_ID_REQUEST,
  payload: id,
});

export const fetchUserByIdSuccess = (user: User) => ({
  type: USER_ACTIONS.FETCH_USER_BY_ID_SUCCESS,
  payload: user,
});

export const fetchUserByIdFailure = (error: ActionError) => ({
  type: USER_ACTIONS.FETCH_USER_BY_ID_FAILURE,
  payload: error,
});

// ============================================================================
// Fetch User by Username Actions
// ============================================================================

export const fetchUserByUsernameRequest = (username: string) => ({
  type: USER_ACTIONS.FETCH_USER_BY_USERNAME_REQUEST,
  payload: username,
});

export const fetchUserByUsernameSuccess = (user: User) => ({
  type: USER_ACTIONS.FETCH_USER_BY_USERNAME_SUCCESS,
  payload: user,
});

export const fetchUserByUsernameFailure = (error: ActionError) => ({
  type: USER_ACTIONS.FETCH_USER_BY_USERNAME_FAILURE,
  payload: error,
});

// ============================================================================
// Assign Role Actions
// ============================================================================

export const assignRoleRequest = (userId: number, roleId: number) => ({
  type: USER_ACTIONS.ASSIGN_ROLE_REQUEST,
  payload: { userId, roleId },
});

export const assignRoleSuccess = (user: User) => ({
  type: USER_ACTIONS.ASSIGN_ROLE_SUCCESS,
  payload: user,
});

export const assignRoleFailure = (error: ActionError) => ({
  type: USER_ACTIONS.ASSIGN_ROLE_FAILURE,
  payload: error,
});

// ============================================================================
// Remove Role Actions
// ============================================================================

export const removeRoleRequest = (userId: number, roleId: number) => ({
  type: USER_ACTIONS.REMOVE_ROLE_REQUEST,
  payload: { userId, roleId },
});

export const removeRoleSuccess = (user: User) => ({
  type: USER_ACTIONS.REMOVE_ROLE_SUCCESS,
  payload: user,
});

export const removeRoleFailure = (error: ActionError) => ({
  type: USER_ACTIONS.REMOVE_ROLE_FAILURE,
  payload: error,
});

// ============================================================================
// Activate User Actions
// ============================================================================

export const activateUserRequest = (userId: number) => ({
  type: USER_ACTIONS.ACTIVATE_USER_REQUEST,
  payload: userId,
});

export const activateUserSuccess = (user: User) => ({
  type: USER_ACTIONS.ACTIVATE_USER_SUCCESS,
  payload: user,
});

export const activateUserFailure = (error: ActionError) => ({
  type: USER_ACTIONS.ACTIVATE_USER_FAILURE,
  payload: error,
});

// ============================================================================
// Deactivate User Actions
// ============================================================================

export const deactivateUserRequest = (userId: number) => ({
  type: USER_ACTIONS.DEACTIVATE_USER_REQUEST,
  payload: userId,
});

export const deactivateUserSuccess = (user: User) => ({
  type: USER_ACTIONS.DEACTIVATE_USER_SUCCESS,
  payload: user,
});

export const deactivateUserFailure = (error: ActionError) => ({
  type: USER_ACTIONS.DEACTIVATE_USER_FAILURE,
  payload: error,
});

// ============================================================================
// Delete User Actions
// ============================================================================

export const deleteUserRequest = (userId: number) => ({
  type: USER_ACTIONS.DELETE_USER_REQUEST,
  payload: userId,
});

export const deleteUserSuccess = (userId: number) => ({
  type: USER_ACTIONS.DELETE_USER_SUCCESS,
  payload: userId,
});

export const deleteUserFailure = (error: ActionError) => ({
  type: USER_ACTIONS.DELETE_USER_FAILURE,
  payload: error,
});

// ============================================================================
// Error and State Management Actions
// ============================================================================

export const clearUserError = () => ({
  type: USER_ACTIONS.CLEAR_ERROR,
});

export const clearSelectedUser = () => ({
  type: USER_ACTIONS.CLEAR_SELECTED_USER,
});

