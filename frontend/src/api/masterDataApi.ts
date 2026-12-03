import axiosClient from './axiosClient';
import { Department, Category, Priority, Employee } from '../types';

export const masterDataApi = {
  getDepartments: (activeOnly = false): Promise<Department[]> => {
    return axiosClient.get('/departments', { params: { activeOnly } });
  },
  getCategories: (departmentId?: string, activeOnly = false): Promise<Category[]> => {
    return axiosClient.get('/categories', { params: { departmentId, activeOnly } });
  },
  getPriorities: (activeOnly = false): Promise<Priority[]> => {
    return axiosClient.get('/priorities', { params: { activeOnly } });
  },
  getEmployees: (departmentId?: string, activeOnly = false): Promise<Employee[]> => {
    return axiosClient.get('/employees', { params: { departmentId, activeOnly } });
  },
  getSupportEngineers: (): Promise<any[]> => {
    return axiosClient.get('/users', { params: { role: 'SUPPORT_ENGINEER' } });
  },
};
