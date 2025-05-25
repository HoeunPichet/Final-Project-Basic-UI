"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sms } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import React, { FC, useActionState } from "react";
import { loginAction, type LoginState } from "@/action/auth/login-action";

export const LoginForm: FC = () => {
  const [state, formAction, isPending] = useActionState<LoginState | null, FormData>(
    loginAction,
    null
  );

  return (
    <form 
      action={formAction}
      className="mx-auto w-[33.5rem] mt-20 lg:mt-0 flex flex-col justify-start"
    >
      <div className="flex flex-col">
        <h2 className="text-2xl md:text-4xl text-red-700 font-bold">
          Welcome to SelaMonty!
        </h2>           
        <h1 className="text-2xl font-bold pt-2">Login</h1>
      </div>

      {/* Global error message */}
      {state?.errors?.general && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mt-4">
          {state.errors.general}
        </div>
      )}

      <fieldset className="flex flex-col gap-8 mt-5 relative z-10" disabled={isPending}>
        <div className="flex flex-col w-full gap-2">
          <Label htmlFor="email">
            Email Address 
          </Label>
          <Input
            id="email"
            name="email"
            type="text"
            startIcon={<Sms className="h-5 w-5 text-gray-400" />}
            placeholder="Email..."  
            className={state?.errors?.email ? "border-red-600" : ""}
          />
          {state?.errors?.email && (
            <span className="text-red-600 text-sm">
              {state.errors.email[0]}
            </span>
          )}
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
            className={state?.errors?.password ? "border-red-500" : ""}
          />
          {state?.errors?.password && (
            <span className="text-red-500 text-sm">
              {state.errors.password[0]}
            </span>
          )}

          <Link
            href="/forgot-password"
            className="self-end text-red-700 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className={isPending ? "opacity-50 cursor-not-allowed" : ""}
        >
          {isPending ? "Logging in..." : "Login"}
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
              type="button"
              disabled={isPending}
              className="flex items-center justify-center gap-2 bg-white rounded-md border border-gray-400 px-4 py-2.5 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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