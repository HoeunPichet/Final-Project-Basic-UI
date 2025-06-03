"use server";

import authService from "@/service/auth/auth.service";
// Define the type for the login parameters
interface LoginParams {
  email: string;
  password: string;
}

export const loginAction = async ({ email, password }: LoginParams) => {
  try {
    if (!email || !password) {
      throw new Error("Email and password are required");
    }
   
    const result = await authService.loginService({ email, password });
     
    if (!result.success) {
      throw new Error(result.error || "Login failed");
    }
    console.log(`Login successful for user: `, result);
    
    return {
      success: true,
      message: "Login successful",
      data: result.data,
    };
    
  } catch (error) {
    console.error("Login action error:", error);
    throw new Error(error instanceof Error ? error.message : "Login failed");
  }
};