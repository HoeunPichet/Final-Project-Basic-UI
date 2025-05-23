// actions/verify-otp.ts
'use server'

import { otpSchema } from "../../app/(website)/(auth)/_lib/validators"

export async function verifyOtpAction(
  prevState: object, 
  formData: FormData
): Promise<{ success: boolean | null; error: string | null }> {
  const otp = formData.get("otp")

  const result = otpSchema.safeParse({ otp })

  if (!result.success) {
    return {
      success: false,
      error: result.error.flatten().fieldErrors.otp?.[0] || "Invalid OTP"
    }
  }

  // TODO: Replace this with your actual OTP verification logic
  return {
    success: true,
    error: null,
  }
}