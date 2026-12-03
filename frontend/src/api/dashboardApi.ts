import axiosClient from './axiosClient';
import { DashboardStats } from '../types';

export const dashboardApi = {
  getStats: (): Promise<DashboardStats> => {
    return axiosClient.get('/dashboard/stats');
  },
};
