/* eslint-disable @typescript-eslint/no-explicit-any */
// services/authService.ts
import { apiRequest } from "@/utils/api";

// Types for authentication data
export type User = {
  email: string;
  name: string;
  role: string;
  avatar?: string;
  createdAt: string;
}

export type LoginCredentials = {
  email: string;
  password: string;
}


export type RegisterData = {
  name: string;
  email: string;
  password: string;
}

export type AuthResponse = {
  user: User;
  token: string;
  refreshToken?: string;
}

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Authentication API functions
export const authService = { 
  // Login user
  async loginService(credentials: LoginCredentials): Promise<ApiResponse<any>> {    
    try {
      const response = await apiRequest('/auths/login', {
        method: 'POST',
        body: credentials,
      });
      console.log("📊 Login response:", response);
      return {
        success: true,  
        data: response,
      };
      
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }; 
    }
  },
   // Get visitor profile
  async getProfile(): Promise<ApiResponse<any>> {
    try {
      const response = await apiRequest('/profile/visitor', {
        method: 'GET',
      });
      console.log("👤 Profile response session", response);
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch profile',
      };
    }
  },
};

export default authService;