"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft2, Key } from "iconsax-reactjs";
import Link from "next/link";
import { FC } from "react";

export const NewPasswordForm: FC = () => {



    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto w-[33.5rem] h-screen lg:mt-0 flex flex-col justify-center"
        >
            <fieldset className="flex flex-col gap-8 mt-5 relative z-10">
                <Link href={"/login"}>  
                    <button className="text-grey-700 cursor-pointer -translate-x-1  hover:text-grey-900 flex items-center gap-2  ">
                        <ArrowLeft2 className="text-start" />
                        Back login
                    </button>
                </Link>
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl md:text-4xl text-red-700 font-bold">
                        New Password
                    </h2>
                    <p className="text-p1 text-grey-900">Please Enter Your New Password below</p>
                </div>



                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        Password
                    </Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"

                        placeholder="Enter password"
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        required
                    />

                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="confirm-password">
                        Confirm Password
                    </Label>
                    <Input
                        id="confirm-password"
                        name="confirm-password"
                        type="password"
                        
                        placeholder="Confirm password"
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        required
                    />
                </div>
                <Button
                    type="submit"
                >
                    Submit
                </Button>
            </fieldset>
        </form>
    );
};