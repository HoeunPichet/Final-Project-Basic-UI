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
        
        // After successful login with your API, create NextAuth session

        // if (nextAuthResult?.error) {
        //   console.error("NextAuth session creation failed:", nextAuthResult.error);
          // Still redirect since your API login was successful
        //   router.push("/");
        // } else {
        //   router.push("/");
        // }
      } else {
        toast.error("Login failed. Please check your credentials.");
      }
    } catch (error) {   
      console.error("Login error:", error);
      toast.error(error instanceof Error ? error.message : "Login failed");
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
      console.log(result);
      // if (result?.error) {
      //   toast.error("Google login failed. Please try again.");
      //   console.error("Google login error:", result.error);
      // } else if (result?.url) {
      //   toast.success("Google login successful!");
      // }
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
          <h1 className="text-h4 pt-2">Login</h1>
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
            {isLoading ? "Logging in..." : "Login"}
          </Button>

          {/* Registration and Google Sign-in */}
          <div className="flex flex-col w-full gap-5">
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-900">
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
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading || isGoogleLoading}
              className="flex items-center justify-center gap-2 bg-white rounded-md border border-gray-400 px-4 py-2.5 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Image
                src="/auth/google.png"
                width={24}
                height={24}
                alt="Google"
              />
              <span className="font-medium text-gray-900">
                {isGoogleLoading ? "Signing in..." : "Sign in with Google"}
              </span>
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};