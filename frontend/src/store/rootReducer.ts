import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import ticketReducer from './slices/ticketSlice';
import commentReducer from './slices/commentSlice';
import masterDataReducer from './slices/masterDataSlice';
import dashboardReducer from './slices/dashboardSlice';
import uiReducer from './slices/uiSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  tickets: ticketReducer,
  comments: commentReducer,
  masterData: masterDataReducer,
  dashboard: dashboardReducer,
  ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
