import { apiService } from './api';
import { User, LoginFormData, RegisterFormData, ApiResponse } from '../types';

export interface AuthResponse {
  user: User;
  token: string;
}

export class AuthService {
  async login(data: LoginFormData): Promise<AuthResponse> {
    const response = await apiService.post<ApiResponse<AuthResponse>>('/auth/login', data);

    if (response.success && response.data) {
      // Store token and user data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      return response.data;
    }

    throw new Error(response.message || 'Login failed');
  }

  async register(data: RegisterFormData): Promise<AuthResponse> {
    const { confirmPassword, ...registerData } = data;
    const response = await apiService.post<ApiResponse<AuthResponse>>('/auth/register', registerData);

    if (response.success && response.data) {
      // Store token and user data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      return response.data;
    }

    throw new Error(response.message || 'Registration failed');
  }

  async getProfile(): Promise<User> {
    const response = await apiService.get<ApiResponse<User>>('/auth/profile');

    if (response.success && response.data) {
      // Update stored user data
      localStorage.setItem('user', JSON.stringify(response.data));
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch profile');
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await apiService.put<ApiResponse<User>>('/auth/profile', data);

    if (response.success && response.data) {
      // Update stored user data
      localStorage.setItem('user', JSON.stringify(response.data));
      return response.data;
    }

    throw new Error(response.message || 'Failed to update profile');
  }

  async changePassword(data: { currentPassword: string; newPassword: string }): Promise<void> {
    const response = await apiService.put<ApiResponse<null>>('/auth/change-password', data);

    if (!response.success) {
      throw new Error(response.message || 'Failed to change password');
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getCurrentUser();
  }
}

export const authService = new AuthService();