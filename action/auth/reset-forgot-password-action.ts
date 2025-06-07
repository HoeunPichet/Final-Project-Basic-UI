"use server"

import authService from "@/service/auth/auth.service";

interface ResetForgotPasswordParams { 
  token : string;
  password: string;
}

export const resetForgotPasswordActions = async ({token , password}: ResetForgotPasswordParams) => {
  try {
    const result = await authService.resetPasswordSevice({token , password})
    if (result.success) {
      return {
        success: true,
        data: result.data,
      };
    } else {
      return {
        success: false,
      };
    }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return {
      success: false,
      error: "Something went wrong. Please try again."
    };
  }
};