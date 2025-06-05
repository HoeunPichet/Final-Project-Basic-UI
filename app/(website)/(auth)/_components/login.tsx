"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sms } from "iconsax-reactjs";
import Link from "next/link";
import React, { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { loginAction } from "@/action/auth/login-action";
import { toast } from "react-toastify";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import loadingImage from "../../../../public/loading/loading.svg"
// Zod validation schema
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email cannot be empty")
    .email("Invalid email address"),
  password: z
    .string()
    .min(1, "Password cannot be empty")
    .min(8, "Password must have at least 8 characters")
    .max(20, "Password cannot exceed 20 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Handle credentials login (your existing method)
  const handleLogin = async (data: LoginFormData) => {
  
    setIsLoading(true);
    try {
      // Use your existing server action
      const result = await loginAction(data);
      console.log("Login response:", result);
      if (result?.data?.status === "OK") {
        toast.success(result?.data?.message);
        router.push("/");
      } else {
        toast.error(
          result?.data?.errors?.password ||
          result?.data?.errors?.message 
        );
      }

    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Google login
  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      const result = await signIn("google", {
        redirect: true,
        callbackUrl: "/",
      });
      console.log(result)
    } catch (error) {
      console.error("Google login error:", error);
      toast.error("An error occurred during Google login");
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="mx-auto w-[33.5rem] mt-20 lg:mt-0 flex flex-col justify-start"
      >
        <div className="flex flex-col">
          <h2 className="text-h4 md:text-4xl text-primary-700">
            Welcome to SelaMonty!
          </h2>
          <h1 className="text-h4 pt-2 text-grey-900">Login</h1>
        </div>

        <fieldset className="flex flex-col gap-8 mt-5 relative z-10">
          {/* Email Field */}
          <div className="flex flex-col w-full gap-2">
            <Label htmlFor="email">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Email..."
              startIcon={<Sms className="h-5 w-5 text-gray-400" />}
              {...register("email")}
              className={errors.email ? "border-primary-500" : ""}
              disabled={isLoading}
            />
            {errors.email && (
              <span className="text-primary-500 text-sm mt-1">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password Field */}
          <div className="flex flex-col w-full gap-2">
            <Label htmlFor="password">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              startIcon={<Key className="h-5 w-5 text-gray-400" />}
              togglePassword={true}
              {...register("password")}
              className={errors.password ? "border-primary-500" : ""}
              disabled={isLoading}
            />
            {errors.password && (
              <span className="text-primary-500 text-sm mt-1">
                {errors.password.message}
              </span>
            )}

            <Link
              href="/forgot-password"
              className="self-end text-primary-700 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full text-white"
            disabled={isLoading || isGoogleLoading}
          >
            {isLoading ? <Image src={loadingImage} className="w-7 h-7 object-cover" alt="loading"/> : "Login"}
          </Button>

          {/* Registration and Google Sign-in */}
          <div className="flex flex-col w-full gap-5">
            <div className="flex items-center justify-center gap-2">
              <span className="text-grey-900">
                Don&apos;t have an account?
              </span>
              <Link
                href="/register"
                className="text-primary-700 hover:underline"
              >
                Register
              </Link>
            </div>

            {/* Updated Google Sign-in Button */}
            <Button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading || isGoogleLoading}
              className="flex items-center justify-center cursor-pointer gap-2 bg-white rounded-md border border-grey-400 px-4 py-2.5 hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Image
                src="/auth/google.png"
                width={24}
                height={24}
                alt="Google"
              />
              <span className="text-s1 text-grey-700">
                {isGoogleLoading ? <Image src={loadingImage} className="w-7 h-7 object-cover" alt="loading"/> : "Sign in with Google"}
              </span>
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};