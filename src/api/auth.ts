import axiosInstance from '@/utils/axios';
import {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
  MessageResponse,
} from '@/types';

export const authApi = {
  // Register new user
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/register', credentials);
    return response.data;
  },

  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  // Logout user
  logout: async (): Promise<MessageResponse> => {
    const response = await axiosInstance.post<MessageResponse>('/auth/logout');
    return response.data;
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    const response = await axiosInstance.get<User>('/auth/me');
    return response.data;
  },
};
