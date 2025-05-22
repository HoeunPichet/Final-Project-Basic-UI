"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sms } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import React, { FC, useState } from "react";
export const LoginForm: FC = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
        console.log("Form submitted", formData);
    };

    return (
        <form 
            onSubmit={handleSubmit}
            className="mx-auto w-[33.5rem] mt-20 lg:mt-0 flex flex-col justify-start"
        >
            <div className="flex flex-col">
                <h2 className="text-2xl md:text-4xl text-red-700 font-bold">
                    Welcome to SeilaMunty!
                </h2>           
                <h1 className="text-2xl font-bold pt-2">Login</h1>
            </div>
            <fieldset className="flex flex-col gap-8 mt-5 relative z-10">
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="email">
                        Email Address <span className='text-primary-500'>*</span>
                    </Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                        placeholder="Email..."  
                        required
                    />
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        Password <span className="text-primary-500">*</span>
                    </Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        required
                    />

                    <Link
                        href="/forgot-password"
                        className="self-end text-red-700 hover:underline"
                    >
                        Forgot password?
                    </Link>
                </div>
                <Button
                    type="submit"
                >
                    Login
                </Button>
                <div className="flex flex-col w-full gap-5">
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-gray-900">
                            Don&apos;t have an account?
                        </span>
                        <Link
                            href="/register"
                            className="text-red-700 hover:underline"
                        >
                            Register
                        </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <p className="text-s2 text-grey-900">
                            Or continue with
                        </p>
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 bg-white rounded-md border border-gray-400 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                        >
                            <Image
                                src="/auth/google.png"
                                width={24}
                                height={24}
                                alt="Google"
                            />
                            <span className="font-medium text-gray-900">
                                    Sign up with Google
                            </span>
                        </button>
                    </div>
                </div>
            </fieldset>
        </form>
    );
};