import { z } from "zod";

// Password regex patterns
const passwordRegex = {
  // At least 6 characters, 1 letter, 1 number
  medium: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/,
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  strong: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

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
    .regex(
      passwordRegex.medium,
      "Password must contain at least one letter and one number"
    ),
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


