/**
 * Authentication Redux Saga
 *
 * Handles side effects for authentication operations.
 * Follows the saga pattern for async operations and business logic.
 * Decouples business logic from React components.
 *
 * @module store/auth/sagas
 */

import { call, put, takeEvery } from 'redux-saga/effects';
import {
  AUTH_ACTIONS,
  loginSuccess,
  loginFailure,
  registerSuccess,
  registerFailure,
  getCurrentUserSuccess,
  getCurrentUserFailure,
  changePasswordSuccess,
  changePasswordFailure,
  refreshTokenSuccess,
  refreshTokenFailure,
} from './actions';
import { authService } from '../../services/auth.service';
import {
  LoginCredentials,
  RegisterCredentials,
  ChangePasswordRequest
} from '../../types';

/**
 * Login saga
 * Handles user login logic
 */
function* loginSaga(action: any): Generator<any, void, any> {
  try {
    const credentials: LoginCredentials = action.payload;
    const response = yield call([authService, authService.login], credentials);
    yield put(loginSuccess(response));
  } catch (error: any) {
    yield put(loginFailure({
      message: error.message || 'Login failed',
    }));
  }
}

/**
 * Register saga
 * Handles user registration logic
 */
function* registerSaga(action: any): Generator<any, void, any> {
  try {
    const credentials: RegisterCredentials = action.payload;
    const response = yield call([authService, authService.register], credentials);
    yield put(registerSuccess(response));
  } catch (error: any) {
    yield put(registerFailure({
      message: error.message || 'Registration failed',
    }));
  }
}

/**
 * Get current user saga
 * Fetches current authenticated user information
 */
function* getCurrentUserSaga(): Generator<any, void, any> {
  try {
    const response = yield call([authService, authService.getCurrentUser]);
    yield put(getCurrentUserSuccess(response));
  } catch (error: any) {
    yield put(getCurrentUserFailure({
      message: error.message || 'Failed to fetch current user',
    }));
  }
}

/**
 * Change password saga
 * Handles password change logic
 */
function* changePasswordSaga(action: any): Generator<any, void, any> {
  try {
    const request: ChangePasswordRequest = action.payload;
    const response = yield call([authService, authService.changePassword], request);
    yield put(changePasswordSuccess(response.message));
  } catch (error: any) {
    yield put(changePasswordFailure({
      message: error.message || 'Password change failed',
    }));
  }
}

/**
 * Refresh token saga
 * Handles token refresh logic
 */
function* refreshTokenSaga(): Generator<any, void, any> {
  try {
    const response = yield call([authService, authService.refreshToken]);
    yield put(refreshTokenSuccess(response));
  } catch (error: any) {
    yield put(refreshTokenFailure({
      message: error.message || 'Token refresh failed',
    }));
  }
}

/**
 * Root saga for authentication
 * Watches for authentication actions and triggers corresponding sagas
 */
export function* authSaga(): Generator<any, void, any> {
  yield takeEvery(AUTH_ACTIONS.LOGIN_REQUEST, loginSaga);
  yield takeEvery(AUTH_ACTIONS.REGISTER_REQUEST, registerSaga);
  yield takeEvery(AUTH_ACTIONS.GET_CURRENT_USER_REQUEST, getCurrentUserSaga);
  yield takeEvery(AUTH_ACTIONS.CHANGE_PASSWORD_REQUEST, changePasswordSaga);
  yield takeEvery(AUTH_ACTIONS.REFRESH_TOKEN_REQUEST, refreshTokenSaga);
}
