import { all, fork } from 'redux-saga/effects';
import { authSaga } from './sagas/authSaga';
import { ticketSaga } from './sagas/ticketSaga';
import { commentSaga } from './sagas/commentSaga';
import { masterDataSaga } from './sagas/masterDataSaga';
import { dashboardSaga } from './sagas/dashboardSaga';

export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(ticketSaga),
    fork(commentSaga),
    fork(masterDataSaga),
    fork(dashboardSaga),
  ]);
}
