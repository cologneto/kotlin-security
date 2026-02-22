/**
 * User Management Redux Saga
 *
 * Handles side effects for user management operations.
 * Implements business logic for user CRUD operations.
 * Coordinates with services and dispatches appropriate actions.
 *
 * @module store/user/sagas
 */

import { call, put, takeEvery } from 'redux-saga/effects';
import {
  USER_ACTIONS,
  fetchUsersSuccess,
  fetchUsersFailure,
  fetchUserByIdSuccess,
  fetchUserByIdFailure,
  fetchUserByUsernameSuccess,
  fetchUserByUsernameFailure,
  assignRoleSuccess,
  assignRoleFailure,
  removeRoleSuccess,
  removeRoleFailure,
  activateUserSuccess,
  activateUserFailure,
  deactivateUserSuccess,
  deactivateUserFailure,
  deleteUserSuccess,
  deleteUserFailure,
} from './actions';
import { userService } from '../../services/user.service';

/**
 * Fetch all users saga
 */
function* fetchUsersSaga(): Generator<any, void, any> {
  try {
    const users = yield call(userService.getAllUsers);
    yield put(fetchUsersSuccess(users));
  } catch (error: any) {
    yield put(fetchUsersFailure({
      message: error.message || 'Failed to fetch users',
    }));
  }
}

/**
 * Fetch user by ID saga
 */
function* fetchUserByIdSaga(action: any): Generator<any, void, any> {
  try {
    const user = yield call(userService.getUserById, action.payload);
    yield put(fetchUserByIdSuccess(user));
  } catch (error: any) {
    yield put(fetchUserByIdFailure({
      message: error.message || 'Failed to fetch user',
    }));
  }
}

/**
 * Fetch user by username saga
 */
function* fetchUserByUsernameSaga(action: any): Generator<any, void, any> {
  try {
    const user = yield call(userService.getUserByUsername, action.payload);
    yield put(fetchUserByUsernameSuccess(user));
  } catch (error: any) {
    yield put(fetchUserByUsernameFailure({
      message: error.message || 'Failed to fetch user',
    }));
  }
}

/**
 * Assign role to user saga
 */
function* assignRoleSaga(action: any): Generator<any, void, any> {
  try {
    const { userId, roleId } = action.payload;
    const user = yield call(userService.assignRoleToUser, userId, roleId);
    yield put(assignRoleSuccess(user));
  } catch (error: any) {
    yield put(assignRoleFailure({
      message: error.message || 'Failed to assign role',
    }));
  }
}

/**
 * Remove role from user saga
 */
function* removeRoleSaga(action: any): Generator<any, void, any> {
  try {
    const { userId, roleId } = action.payload;
    const user = yield call(userService.removeRoleFromUser, userId, roleId);
    yield put(removeRoleSuccess(user));
  } catch (error: any) {
    yield put(removeRoleFailure({
      message: error.message || 'Failed to remove role',
    }));
  }
}

/**
 * Activate user saga
 */
function* activateUserSaga(action: any): Generator<any, void, any> {
  try {
    const user = yield call(userService.activateUser, action.payload);
    yield put(activateUserSuccess(user));
  } catch (error: any) {
    yield put(activateUserFailure({
      message: error.message || 'Failed to activate user',
    }));
  }
}

/**
 * Deactivate user saga
 */
function* deactivateUserSaga(action: any): Generator<any, void, any> {
  try {
    const user = yield call(userService.deactivateUser, action.payload);
    yield put(deactivateUserSuccess(user));
  } catch (error: any) {
    yield put(deactivateUserFailure({
      message: error.message || 'Failed to deactivate user',
    }));
  }
}

/**
 * Delete user saga
 */
function* deleteUserSaga(action: any): Generator<any, void, any> {
  try {
    yield call(userService.deleteUser, action.payload);
    yield put(deleteUserSuccess(action.payload));
  } catch (error: any) {
    yield put(deleteUserFailure({
      message: error.message || 'Failed to delete user',
    }));
  }
}

/**
 * Root saga for user management
 */
export function* userSaga(): Generator<any, void, any> {
  yield takeEvery(USER_ACTIONS.FETCH_USERS_REQUEST, fetchUsersSaga);
  yield takeEvery(USER_ACTIONS.FETCH_USER_BY_ID_REQUEST, fetchUserByIdSaga);
  yield takeEvery(USER_ACTIONS.FETCH_USER_BY_USERNAME_REQUEST, fetchUserByUsernameSaga);
  yield takeEvery(USER_ACTIONS.ASSIGN_ROLE_REQUEST, assignRoleSaga);
  yield takeEvery(USER_ACTIONS.REMOVE_ROLE_REQUEST, removeRoleSaga);
  yield takeEvery(USER_ACTIONS.ACTIVATE_USER_REQUEST, activateUserSaga);
  yield takeEvery(USER_ACTIONS.DEACTIVATE_USER_REQUEST, deactivateUserSaga);
  yield takeEvery(USER_ACTIONS.DELETE_USER_REQUEST, deleteUserSaga);
}

