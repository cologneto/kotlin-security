/**
 * Root Redux Store Configuration
 *
 * Central Redux store setup combining all reducers and sagas.
 * Implements the Composition pattern.
 * Configures Redux middleware (Redux-Saga).
 *
 * @module store/rootReducer
 */

import { combineReducers } from 'redux';
import { authReducer } from './auth/reducer';
import { userReducer } from './user/reducer';

export const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

