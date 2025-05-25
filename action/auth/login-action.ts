"use server";

import { validateLogin } from "../../app/(website)/(auth)/_lib/validators";
import { redirect } from "next/navigation";
// import { signIn } from "@/lib/auth"; // Your auth implementation
// import { cookies } from "next/headers";
export type LoginState = {
  success?: boolean;
  message?: string;
  errors?: {
    email?: string[];
    password?: string[];
    general?: string;
  };
};

export async function loginAction(
  prevState: LoginState | null,
  formData: FormData
): Promise<LoginState> {
  // Validate form data with Zod
  const validation = validateLogin(formData);
  
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validation.data;

  try {
    // Replace this with your actual authentication logic
    // Examples:
    
    // Option 1: NextAuth.js
    // const result = await signIn("credentials", {
    //   email,
    //   password,
    //   redirect: false,
    // });
    
    // Option 2: Custom API call
    // const response = await fetch(`${process.env.API_URL}/auth/login`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email, password }),
    // });
    
    // Option 3: Direct database check (simplified example)
    // const user = await db.user.findUnique({
    //   where: { email },
    // });
    // 
    // if (!user || !await bcrypt.compare(password, user.password)) {
    //   return {
    //     success: false,
    //     errors: { general: "Invalid email or password" },
    //   };
    // }

    // Simulate authentication (replace with real logic)
    if (email === "test@example.com" && password === "password123") {
      // Set authentication cookie/session here
      // cookies().set("auth-token", "your-jwt-token", {
      //   httpOnly: true,
      //   secure: process.env.NODE_ENV === "production",
      //   sameSite: "lax",
      //   maxAge: 60 * 60 * 24 * 7, // 7 days
      // });
      redirect("/dashboard");
    } else {
      return {
        success: false,
        errors: { general: "Invalid email or password" },
      };
    }
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      errors: { 
        general: "An error occurred during login. Please try again." 
      },
    };
  }
}