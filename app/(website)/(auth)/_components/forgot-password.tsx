"use client"
import { FC } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowLeft2, Sms } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
export const ForgotPasswordForm: FC = () => {
    return (
        <form
            className="mx-auto w-[33.5rem] lg:mt-0 flex flex-col justify-center"
        >
            <Link href={"/login"}>
                <button className="text-grey-700 cursor-pointer -translate-x-1  hover:text-grey-900 flex items-center gap-2 mb-6  ">
                    <ArrowLeft2  className="text-start" />
                    Back login
                </button>
            </Link>
            <div className="flex flex-col gap-6 justify-center items-start">
                <div className="flex flex-col gap-2">
                <h1 className="text-h4  lg:text-h4 text-primary-700">
                    Forgot your password?
                </h1>
                <div className="text-p1 text-grey-900 ">
                    <p>Don’t worry, happens to all of us.</p>
                    <p>Enter your email below to recover your password</p>
                </div>
                </div>
                <div className="justify-center flex w-full">
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="text">
                            Email Address
                        </Label>
                        <Input
                            id="text"
                            name="text"
                            type="text"
                            startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                            placeholder="Email..."
                        />
                    </div>
                </div>
                <Link  href={"/forgot-password/new-password"} className="w-full">
                <Button className="w-full" type="submit">
                    Submit
                </Button>
                </Link>
                <div className="flex flex-col gap-2 w-full">
                    <p className="text-s2 text-grey-900">
                        Or continue with
                    </p>

                    <button
                        type="submit"
                        className="flex items-center justify-center w-full
                         gap-2 bg-white rounded-md border-1 border-grey-400 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                    >
                        <Image
                            src="/auth/google.png"
                            width={24}
                            height={24}
                            alt="Google"
                        />
                        <span className="text-s1 text-grey-700 ">
                            Sign up with Google
                        </span>
                    </button>
                </div>
            </div>
        </form>

    );
};