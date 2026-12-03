import { useCallback } from 'react';
import { useAppDispatch } from '../store';
import { showSnackbar } from '../store/slices/uiSlice';

export const useNotification = () => {
  const dispatch = useAppDispatch();

  const showSuccess = useCallback(
    (message: string) => {
      dispatch(showSnackbar({ message, severity: 'success' }));
    },
    [dispatch],
  );

  const showError = useCallback(
    (message: string) => {
      dispatch(showSnackbar({ message, severity: 'error' }));
    },
    [dispatch],
  );

  const showInfo = useCallback(
    (message: string) => {
      dispatch(showSnackbar({ message, severity: 'info' }));
    },
    [dispatch],
  );

  const showWarning = useCallback(
    (message: string) => {
      dispatch(showSnackbar({ message, severity: 'warning' }));
    },
    [dispatch],
  );

  return {
    showSuccess,
    showError,
    showInfo,
    showWarning,
  };
};

export default useNotification;
