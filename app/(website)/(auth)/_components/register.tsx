/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Key, Sms, User } from 'iconsax-reactjs';
import Link from 'next/link';
import React, { FC, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import loadingImage from "../../../../public/loading/loading.svg"
// Import your schema and types (you'll need to define these)
import { createRegisterSchema , RegisterFormData } from '../_lib/validators';
import { registerAction } from '@/action/auth/register-action';
import LoginGoogle from './login-google';
import Image from 'next/image';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { RequiredStar } from '@/components/feature/label/required-star';
import { LoginForm } from './login';
import LoadingForm from '@/components/feature/loading/loading-form';

export const RegisterForm: FC = () => {
    const t = useTranslations("registerPage")
    const registerSchema = createRegisterSchema(t);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        mode: "onChange", // Validate on every keystroke
        reValidateMode: "onChange",
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
        },
    });

    // Handle registration (fixed method name and logic)
const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
        // Use register action instead of login action
        const result = await registerAction(data);
        if (result?.data?.status == "CREATED") {
            toast.success(result?.data?.message);
            // Navigate to OTP page with query parameters
            const queryParams = new URLSearchParams({
                email: data.email,
                // Add other relevant data you want to pass
                ...(data.fullName && { fullName: data.fullName }),
                ...(result?.data?.userId && { userId: result.data.userId.toString() }),
                ...(result?.data?.token && { token: result.data.token })
            });
            
            router.push(`/register/otp?${queryParams.toString()}`);
            
        } else {
            const errors = result?.data?.errors;
            if (errors && (errors.email || errors.password || errors.fullName || errors.message)) {
                toast.error(
                    errors.email ||
                    errors.password ||
                    errors.fullName ||
                    errors.message
                );
            }
        }
    } catch (error) {
        toast.error("An error occurred during registration");
    } finally {
        setIsLoading(false);
    }
};

    return (
        <div className="relative w-full min-h-screen p-6 flex items-center justify-center">
            <form onSubmit={handleSubmit(handleRegister)} className="mx-auto w-[33.5rem] sm:mt-20 mt-20 md:mt-40 lg:mt-15">
                <div className="flex flex-col gap-1">
                    <h1 className="text-h4 lg:text-h4 text-primary-700">
                        {t("title")}
                    </h1>
                    <p className="text-p1 text-grey-900">
                       {t("details")}
                    </p>
                </div>

                <fieldset className="flex flex-col gap-7 mt-5 relative z-10 w-full">
                    {/* Full Name Field */}
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="fullName">
                         {t("fname")}
                        <RequiredStar/>
                        </Label>
                        <Input
                            id="fullName"
                            type="text"
                            startIcon={<User className="h-5 w-5 text-gray-400" />}
                            placeholder={t("inputFname")}
                            {...register("fullName")}
                        />
                        {errors.fullName && (
                            <span className="text-red-500 text-sm">{errors.fullName.message}</span>
                        )}
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="email">
                           {t("email")}
                           <RequiredStar/>
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder={t("inputEmail")}
                            startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                            {...register("email")}
                        />
                        {errors.email && (
                            <span className="text-red-500 text-sm">{errors.email.message}</span>
                        )}
                    </div>

                    {/* Password Field */}
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="password">
                           {t("pass")}
                           <RequiredStar/>
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder={t("inputPass")}
                            startIcon={<Key className="h-5 w-5 text-gray-400" />}
                            togglePassword={true}
                            {...register("password")}
                        />
                        {errors.password && (
                            <span className="text-red-500 text-sm">{errors.password.message}</span>
                        )}
                    </div>

                    {/* Submit Button */}
                    <Button
                        className='w-full'
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <LoadingForm title={t("loading")}/>
                        ) : (
                            <span>{t("title")}</span>
                        )}
                    </Button>

                    <div className="flex flex-col w-full gap-5">
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-gray-900">
                                {t("already")}
                            </span>
                            <Link
                                href="/login"
                                className="text-red-700 hover:underline"
                            >
                                {t("login")}
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2">
                            <p className="text-s2 text-grey-900">
                                {t("continue")}
                            </p>
                            <LoginGoogle />
                        </div>
                    </div>
                </fieldset>
            </form>
        </div>
    );
};