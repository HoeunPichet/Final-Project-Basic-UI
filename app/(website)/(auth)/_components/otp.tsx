"use client"
import { FC } from "react";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button";


export const OtpForm: FC = () => {
    return (
        
        <form
            className="mx-auto max-w-[25rem] h-screen  lg:mt-0 flex flex-col justify-center"
        >
            <div className="flex flex-col gap-3 justify-center items-center">
                <h1 className="text-h4 text-center lg:text-h4 text-primary-700">
                    Enter verification code
                </h1>
                <p className="text-p1 text-grey-900 text-center">
                    We have sent you an email. Please check your inbox and complete the OTP verification.
                </p>
                <div className="justify-center flex">
                    <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
                        <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>
                    </InputOTP>
              </div>
                <p className="text-p1 text-grey-500 text-center">
                    The OTP has been expired in <span className="text-primary-700"> 2:30 </span> s
                </p>
           
            <Button className="w-36 cursor-pointer" type="submit"> 
                Verify
            </Button> 
              <button>
                <span className="text-p1  text-grey-500 text-center pb-2 cursor-pointer underline underline-offset-3 underline-grey-500">
                    Resend OTP
                </span>
              </button>
            </div>
        </form>

    );
};