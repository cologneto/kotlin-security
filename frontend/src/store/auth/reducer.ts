/**
 * Authentication Redux Reducer
 *
 * Pure function that takes current state and action, returns new state.
 * Follows Redux best practices: immutable updates, no side effects.
 * Handles state for login, register, current user, and token management.
 *
 * @module store/auth/reducer
 */

import { AUTH_ACTIONS } from './actions';
import { AsyncState, AuthResponse, CurrentUserResponse } from '../../types';

interface AuthState extends AsyncState<AuthResponse> {
  currentUser: CurrentUserResponse | null;
  isAuthenticated: boolean;
  passwordChangeSuccess: boolean;
}

const initialState: AuthState = {
  data: null,
  currentUser: null,
  loading: false,
  error: null,
  success: false,
  isAuthenticated: false,
  passwordChangeSuccess: false,
};

export const authReducer = (
  state: AuthState = initialState,
  action: any
): AuthState => {
  switch (action.type) {
    // Login
    case AUTH_ACTIONS.LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        success: false,
      };
    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        success: true,
        data: action.payload,
        isAuthenticated: true,
      };
    case AUTH_ACTIONS.LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        success: false,
        isAuthenticated: false,
      };

    // Register
    case AUTH_ACTIONS.REGISTER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        success: false,
      };
    case AUTH_ACTIONS.REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        success: true,
        data: action.payload,
        isAuthenticated: true,
      };
    case AUTH_ACTIONS.REGISTER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        success: false,
        isAuthenticated: false,
      };

    // Get Current User
    case AUTH_ACTIONS.GET_CURRENT_USER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case AUTH_ACTIONS.GET_CURRENT_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        currentUser: action.payload,
      };
    case AUTH_ACTIONS.GET_CURRENT_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
      };

    // Change Password
    case AUTH_ACTIONS.CHANGE_PASSWORD_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        passwordChangeSuccess: false,
      };
    case AUTH_ACTIONS.CHANGE_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        passwordChangeSuccess: true,
      };
    case AUTH_ACTIONS.CHANGE_PASSWORD_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        passwordChangeSuccess: false,
      };

    // Refresh Token
    case AUTH_ACTIONS.REFRESH_TOKEN_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case AUTH_ACTIONS.REFRESH_TOKEN_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        isAuthenticated: true,
      };
    case AUTH_ACTIONS.REFRESH_TOKEN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        isAuthenticated: false,
      };

    // Logout
    case AUTH_ACTIONS.LOGOUT:
      return initialState;

    // Clear Error
    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

