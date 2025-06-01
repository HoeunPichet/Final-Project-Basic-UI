"use client"

import { FC } from "react"
import { useActionState } from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"
import { verifyOtpAction } from "@/action/auth/otp-action"
import Link from "next/link"

export const OtpForm: FC = () => {
  const [state, formAction] = useActionState(verifyOtpAction, {
    success: false, // Changed from null to false
    error: null,
  })
  return (
    <form
      action={formAction}
      className="mx-auto max-w-[25rem] h-screen flex flex-col justify-center"
    >
      <div className="flex flex-col gap-3 justify-center items-center">
        <h1 className="text-h4 text-center text-primary-700">Enter verification code</h1>
        <p className="text-p1 text-grey-900 text-center">
          We have sent you an email. Please check your inbox and complete the OTP verification.
        </p>

        <div className="justify-center flex">
          <InputOTP
            name="otp"
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            autoComplete="one-time-code"
          >
            <InputOTPGroup>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot key={i} index={i} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        {state.error && (
          <p className="text-sm text-red-500">{state.error}</p>
        )}

        <p className="text-p1 text-grey-500 text-center">
          The OTP has been expired in <span className="text-primary-700">2:30</span> s
        </p>
        <Link href="/login" className="text-p1 text-grey-500 underline underline-offset-3 cursor-pointer"><Button className="w-36" type="submit">Verify</Button></Link>
        

        <button type="button">
          <span className="text-p1 text-grey-500 underline underline-offset-3 cursor-pointer">
            Resend OTP
          </span>
        </button>

        {state.success && (
          <p className="text-green-600 text-sm">OTP Verified Successfully!</p>
        )}
      </div>
    </form>
  )
}
