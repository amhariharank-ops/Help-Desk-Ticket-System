import axiosClient from './axiosClient';
import { User } from '../types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export const authApi = {
  login: (payload: LoginPayload): Promise<AuthResponse> => {
    return axiosClient.post('/auth/login', payload);
  },
  register: (payload: RegisterPayload): Promise<AuthResponse> => {
    return axiosClient.post('/auth/register', payload);
  },
  getProfile: (): Promise<any> => {
    return axiosClient.get('/profile');
  },
  updateProfile: (data: { name?: string; phone?: string; avatar?: string }): Promise<User> => {
    return axiosClient.patch('/profile', data);
  },
  changePassword: (data: { currentPassword: string; newPassword: string }): Promise<any> => {
    return axiosClient.post('/profile/change-password', data);
  },
};
