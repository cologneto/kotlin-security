/**
 * User Management Redux Reducer
 *
 * Manages user management state.
 * Pure function handling immutable state updates.
 * Tracks all user-related operations and their states.
 *
 * @module store/user/reducer
 */

import { USER_ACTIONS } from './actions';
import { AsyncState, User } from '../../types';

interface UserState {
  users: User[];
  selectedUser: User | null;
  loading: boolean;
  error: string | null;
  success: boolean;
  operationLoading: boolean;
}

const initialState: UserState = {
  users: [],
  selectedUser: null,
  loading: false,
  error: null,
  success: false,
  operationLoading: false,
};

export const userReducer = (
  state: UserState = initialState,
  action: any
): UserState => {
  switch (action.type) {
    // Fetch all users
    case USER_ACTIONS.FETCH_USERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        success: false,
      };
    case USER_ACTIONS.FETCH_USERS_SUCCESS:
      return {
        ...state,
        loading: false,
        users: action.payload,
        error: null,
        success: true,
      };
    case USER_ACTIONS.FETCH_USERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        success: false,
      };

    // Fetch user by ID
    case USER_ACTIONS.FETCH_USER_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case USER_ACTIONS.FETCH_USER_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        selectedUser: action.payload,
        error: null,
      };
    case USER_ACTIONS.FETCH_USER_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
      };

    // Fetch user by username
    case USER_ACTIONS.FETCH_USER_BY_USERNAME_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case USER_ACTIONS.FETCH_USER_BY_USERNAME_SUCCESS:
      return {
        ...state,
        loading: false,
        selectedUser: action.payload,
        error: null,
      };
    case USER_ACTIONS.FETCH_USER_BY_USERNAME_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
      };

    // Assign role
    case USER_ACTIONS.ASSIGN_ROLE_REQUEST:
      return {
        ...state,
        operationLoading: true,
        error: null,
      };
    case USER_ACTIONS.ASSIGN_ROLE_SUCCESS:
      return {
        ...state,
        operationLoading: false,
        selectedUser: action.payload,
        users: state.users.map(u => u.id === action.payload.id ? action.payload : u),
        success: true,
      };
    case USER_ACTIONS.ASSIGN_ROLE_FAILURE:
      return {
        ...state,
        operationLoading: false,
        error: action.payload.message,
      };

    // Remove role
    case USER_ACTIONS.REMOVE_ROLE_REQUEST:
      return {
        ...state,
        operationLoading: true,
        error: null,
      };
    case USER_ACTIONS.REMOVE_ROLE_SUCCESS:
      return {
        ...state,
        operationLoading: false,
        selectedUser: action.payload,
        users: state.users.map(u => u.id === action.payload.id ? action.payload : u),
        success: true,
      };
    case USER_ACTIONS.REMOVE_ROLE_FAILURE:
      return {
        ...state,
        operationLoading: false,
        error: action.payload.message,
      };

    // Activate user
    case USER_ACTIONS.ACTIVATE_USER_REQUEST:
      return {
        ...state,
        operationLoading: true,
        error: null,
      };
    case USER_ACTIONS.ACTIVATE_USER_SUCCESS:
      return {
        ...state,
        operationLoading: false,
        selectedUser: action.payload,
        users: state.users.map(u => u.id === action.payload.id ? action.payload : u),
        success: true,
      };
    case USER_ACTIONS.ACTIVATE_USER_FAILURE:
      return {
        ...state,
        operationLoading: false,
        error: action.payload.message,
      };

    // Deactivate user
    case USER_ACTIONS.DEACTIVATE_USER_REQUEST:
      return {
        ...state,
        operationLoading: true,
        error: null,
      };
    case USER_ACTIONS.DEACTIVATE_USER_SUCCESS:
      return {
        ...state,
        operationLoading: false,
        selectedUser: action.payload,
        users: state.users.map(u => u.id === action.payload.id ? action.payload : u),
        success: true,
      };
    case USER_ACTIONS.DEACTIVATE_USER_FAILURE:
      return {
        ...state,
        operationLoading: false,
        error: action.payload.message,
      };

    // Delete user
    case USER_ACTIONS.DELETE_USER_REQUEST:
      return {
        ...state,
        operationLoading: true,
        error: null,
      };
    case USER_ACTIONS.DELETE_USER_SUCCESS:
      return {
        ...state,
        operationLoading: false,
        users: state.users.filter(u => u.id !== action.payload),
        selectedUser: null,
        success: true,
      };
    case USER_ACTIONS.DELETE_USER_FAILURE:
      return {
        ...state,
        operationLoading: false,
        error: action.payload.message,
      };

    // Clear error
    case USER_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    // Clear selected user
    case USER_ACTIONS.CLEAR_SELECTED_USER:
      return {
        ...state,
        selectedUser: null,
      };

    default:
      return state;
  }
};

