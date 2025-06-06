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
  fullName: string;
  email: string;
  password: string;
}

export type OtpVerify = {
  email: string;
  otp: string;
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
  // Register user
  async registerSevice(credentials: RegisterData): Promise<ApiResponse<any>> {  
    try {
      const response = await apiRequest('/auths/register/visitor', {
        method: 'POST',
        body: credentials,
      });
      return {
        success: true,  
        data: response,
      };
      
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Register failed',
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

  // Get Verify visitor
  async verifyService(email: string, otp: string): Promise<ApiResponse<any>> {
  try {
    const response = await apiRequest(`/auths/verify?email=${encodeURIComponent(email)}&otp=${otp}`, {
      method: 'POST',
    });
    return {
      success: true,
      data: response,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to verify OTP',
    };
  }
  },
  

  //Get auths otp-expiration 
  async verifyOtpExpirationService(email: string): Promise<ApiResponse<any>> {
  try {
    const response = await apiRequest(`/auths/otp-expiration?email=${encodeURIComponent(email)}`, {
      method: 'GET',
    });
    return {
      success: true,
      data: response,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'auths otp-expiration',
    };
  }
  },
  //Get auths otp-expiration 
  async resendOtpService(email: string): Promise<ApiResponse<any>> {
  try {
    const response = await apiRequest(`/auths/resend-otp?email=${encodeURIComponent(email)}`, {
      method: 'POST',
    });
    return {
      success: true,
      data: response,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'auths otp-expiration',
    };
  }
  }

};

export default authService;