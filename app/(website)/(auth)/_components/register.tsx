"use client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {  Key, Sms, User } from 'iconsax-reactjs';
import Image from 'next/image';
import Link from 'next/link';
import React, { FC, useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';

export const RegisterForm: FC = () => {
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

 
    return (
        <div className="relative w-full min-h-screen p-6 flex items-center justify-between">
            <form  className=" mx-auto w-[33.5rem] justify-content-center">
                <div className="flex flex-col gap-1">
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    Registration
                </h1>
                <p className="text-p1 text-grey-900">
                    Enter your details to register
                </p>
                </div>
                {/* Role Cards */}

                <fieldset className="flex flex-col gap-8 mt-5 relative z-10 w-full">
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="fullname">
                            Full Name
                        </Label>
                        <Input
                            id="fullname"
                            name="fullname"
                            type="text"

                            startIcon={<User className="h-5 w-5 text-gray-400" />}
                            placeholder="full Name"
                            
                        />
                    </div>
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="email">
                            Email Adress
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                            
                        />
                    </div>
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="password">
                            Password 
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
                            
                        />
                    </div>
                      {/* Next Button */}
                      <Link href={"/register/visitor/otp"}>
                    <Button
                         className='w-full'
                        type="submit"
                    >
                        <span>Register</span>
                    </Button>
                    </Link>
                    <div className="flex flex-col w-full gap-5">
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-gray-900">
                                Already have an account?
                            </span>
                            <Link
                                href="/login"
                                className="text-red-700 hover:underline"
                            >
                                Login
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
        </div>
    );
};