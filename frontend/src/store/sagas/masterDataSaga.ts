import { all, call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
  fetchMasterDataRequest,
  fetchCategoriesByDepartmentRequest,
  fetchMasterDataSuccess,
  setCategories,
  masterDataFailure,
} from '../slices/masterDataSlice';
import { masterDataApi } from '../../api/masterDataApi';
import { Department, Category, Priority, User } from '../../types';

function* handleFetchMasterData(): Generator<any, void, any> {
  try {
    const [departments, categories, priorities, supportEngineers]: [
      Department[],
      Category[],
      Priority[],
      User[],
    ] = yield all([
      call(masterDataApi.getDepartments, true),
      call(masterDataApi.getCategories, undefined, true),
      call(masterDataApi.getPriorities, true),
      call(masterDataApi.getSupportEngineers),
    ]);

    yield put(
      fetchMasterDataSuccess({
        departments,
        categories,
        priorities,
        supportEngineers,
      }),
    );
  } catch (error: any) {
    yield put(masterDataFailure(error.message));
  }
}

function* handleFetchCategoriesByDept(action: PayloadAction<string>): Generator<any, void, any> {
  try {
    const categories: Category[] = yield call(masterDataApi.getCategories, action.payload, true);
    yield put(setCategories(categories));
  } catch (error: any) {
    yield put(masterDataFailure(error.message));
  }
}

export function* masterDataSaga() {
  yield takeLatest(fetchMasterDataRequest.type, handleFetchMasterData);
  yield takeLatest(fetchCategoriesByDepartmentRequest.type, handleFetchCategoriesByDept);
}
