import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { logout } from '../store/slices/authSlice';
import { Role } from '../types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth,
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const isAdmin = user?.role === Role.ADMIN;
  const isEngineer = user?.role === Role.SUPPORT_ENGINEER;
  const isEmployee = user?.role === Role.EMPLOYEE;

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    isAdmin,
    isEngineer,
    isEmployee,
    logout: handleLogout,
  };
};

export default useAuth;
