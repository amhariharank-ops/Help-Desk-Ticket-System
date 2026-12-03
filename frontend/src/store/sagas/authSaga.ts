import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
  loginRequest,
  registerRequest,
  fetchProfileRequest,
  authSuccess,
  authFailure,
  setUser,
} from '../slices/authSlice';
import { showSnackbar } from '../slices/uiSlice';
import { authApi, LoginPayload, RegisterPayload, AuthResponse } from '../../api/authApi';

function* handleLogin(action: PayloadAction<LoginPayload>): Generator<any, void, any> {
  try {
    const data: AuthResponse = yield call(authApi.login, action.payload);
    yield put(authSuccess({ user: data.user, token: data.accessToken }));
    yield put(showSnackbar({ message: `Welcome back, ${data.user.name}!`, severity: 'success' }));
  } catch (error: any) {
    yield put(authFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

function* handleRegister(action: PayloadAction<RegisterPayload>): Generator<any, void, any> {
  try {
    const data: AuthResponse = yield call(authApi.register, action.payload);
    yield put(authSuccess({ user: data.user, token: data.accessToken }));
    yield put(showSnackbar({ message: 'Registration successful!', severity: 'success' }));
  } catch (error: any) {
    yield put(authFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

function* handleFetchProfile(): Generator<any, void, any> {
  try {
    const data = yield call(authApi.getProfile);
    yield put(setUser(data.user || data));
  } catch (error: any) {
    yield put(authFailure(error.message));
  }
}

export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(registerRequest.type, handleRegister);
  yield takeLatest(fetchProfileRequest.type, handleFetchProfile);
}
