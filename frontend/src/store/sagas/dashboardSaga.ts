import { call, put, takeLatest } from 'redux-saga/effects';
import {
  fetchDashboardRequest,
  fetchDashboardSuccess,
  fetchDashboardFailure,
} from '../slices/dashboardSlice';
import { dashboardApi } from '../../api/dashboardApi';
import { DashboardStats } from '../../types';

function* handleFetchDashboard(): Generator<any, void, any> {
  try {
    const stats: DashboardStats = yield call(dashboardApi.getStats);
    yield put(fetchDashboardSuccess(stats));
  } catch (error: any) {
    yield put(fetchDashboardFailure(error.message));
  }
}

export function* dashboardSaga() {
  yield takeLatest(fetchDashboardRequest.type, handleFetchDashboard);
}
