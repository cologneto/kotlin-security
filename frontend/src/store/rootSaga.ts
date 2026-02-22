/**
 * Root Redux Saga Configuration
 *
 * Combines all sagas into a root saga.
 * Implements the Composition pattern.
 * Centralized place for all side effects.
 *
 * @module store/rootSaga
 */

import { all, fork } from 'redux-saga/effects';
import { authSaga } from './auth/sagas';
import { userSaga } from './user/sagas';

/**
 * Root saga combining all feature sagas
 */
export function* rootSaga(): Generator<any, void, any> {
  yield all([
    fork(authSaga),
    fork(userSaga),
  ]);
}

