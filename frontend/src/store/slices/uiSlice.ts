import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AlertSeverity = 'success' | 'info' | 'warning' | 'error';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: AlertSeverity;
}

interface UiState {
  snackbar: SnackbarState;
  darkMode: boolean;
}

const initialState: UiState = {
  snackbar: {
    open: false,
    message: '',
    severity: 'info',
  },
  darkMode: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showSnackbar: (
      state,
      action: PayloadAction<{ message: string; severity?: AlertSeverity }>,
    ) => {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity || 'info',
      };
    },
    hideSnackbar: (state) => {
      state.snackbar.open = false;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
});

export const { showSnackbar, hideSnackbar, toggleDarkMode } = uiSlice.actions;
export default uiSlice.reducer;
