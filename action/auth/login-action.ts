"use server";

import { signIn } from "@/auth";
import authService from "@/service/auth/auth.service";
import { toast } from "react-toastify";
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
     await signIn("credentials", {
      email,
      password,
      redirect: false, 
    });
    console.log(`Login successful for user: `, result);
    const profileResult = await authService.getProfile();
    console.log("Profile data:", profileResult.data);
    
    return {
      success: true,
      message: "Login successful",
      data: result.data,
    };
    
  } catch (error) {
    console.error("Login action error:", error);
      toast.error(error instanceof Error ? error.message : "Login failed")
    }
};