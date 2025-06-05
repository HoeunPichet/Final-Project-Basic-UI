import { z } from "zod";


// Login Schema
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters")
});

export type LoginInput = z.infer<typeof loginSchema>;

// This is the missing function your action is trying to import
export function validateLogin(formData: FormData) {
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  return loginSchema.safeParse(rawData);
}


export const otpSchema = z.object({
  otp: z
    .string()
    .length(6, "OTP must be exactly 6 digits")
    .regex(/^\d+$/, "OTP must be numeric"),
})

export type OtpInput = z.infer<typeof otpSchema>


