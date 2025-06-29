"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sms } from "iconsax-reactjs";
import Link from "next/link";
import React, { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAction } from "@/action/auth/login-action";
import { useRouter } from "next/navigation";
import { LoginFormData, createLoginSchema } from "../_lib/validators";
import LoginGoogle from "./login-google";
import { toast } from "sonner";
import LoadingForm from "@/components/feature/loading/loading-form";
import { useTranslations } from "next-intl";


export const LoginForm: FC = () => {
  const t = useTranslations("loginPage")
  const loginSchema = createLoginSchema(t); // <-- Add this line
  const [isLoading, setIsLoading] = useState(false);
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
      console.log(result)
      if (result?.data?.payload?.user?.appUserRegister.role === "ROLE_MUSEUM_OWNER" && result?.data?.payload?.user?.isApproved === false) {
        router.push("/museum-owner/overview");
        toast.success(result?.data?.message);
      } else if (result?.data?.payload?.user?.appUserRegister.role === "ROLE_MUSEUM_OWNER" && result?.data?.payload?.user?.isApproved === true) {
        router.push("/museum-owner/overview");
        toast.success(result?.data?.message);

      } else if (result?.data?.payload?.user?.appUserRegister.role === "ROLE_VISITOR") {
        toast.success(result?.data?.message);
        router.push("/");
      }
      else if (result?.data?.payload?.user?.appUserRegister.role === "ROLE_ADMIN") {
        toast.success(result?.data?.message);
        router.push("/admin/overview");
      } else {
        toast.error(
          result?.data?.errors?.password
            ? "Invalid password. Please try again."
            : result?.data?.errors?.message
              ? "Login failed. Invalid password or email"
              : "An unexpected error occurred. Please try again later."
        );
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <form
      onSubmit={handleSubmit(handleLogin)}
      className="mx-auto w-full max-w-[20rem] sm:max-w-[25rem] md:max-w-[30rem] lg:max-w-[33.5rem] xl:max-w-[35rem] px-4 sm:px-6 md:px-8 lg:px-0 mt-8 sm:mt-12 md:mt-16 lg:mt-20 flex flex-col justify-start"
    >
      <div className="flex flex-col">
        <h2 className="text-h4 md:text-4xl text-primary-700">
          {t("welcome")}
        </h2>
        <h1 className="text-h4 pt-2 text-grey-900">{t("login")}</h1>
      </div>

      <fieldset className="flex flex-col gap-6 sm:gap-7 md:gap-8 mt-4 sm:mt-5 md:mt-6 relative z-10">
        {/* Email Field */}
        <div className="flex flex-col w-full gap-2">
          <Label htmlFor="email">
            {t("email")}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={t("placeEmail")}
            startIcon={<Sms className="h-5 w-5 text-grey-400" />}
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
            {t("password")}
          </Label>
          <Input
            id="password"
            type="password"
            placeholder={t("placePass")}
            startIcon={<Key className="h-5 w-5 text-grey-400" />}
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
            {t("forgot")}
          </Link>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full text-white"
          disabled={isLoading}
        >
          {isLoading ? <LoadingForm title="Logining..." /> : `${t("login1")}`}
        </Button>

        {/* Registration and Google Sign-in */}
        <div className="flex flex-col w-full gap-4 sm:gap-5">
          <div className="flex items-center justify-center gap-2">
            <span className="text-grey-900">
              {t("register")}
            </span>
            <Link
              href="/register"
              className="text-primary-700 hover:underline"
            >
              {t("register1")}
            </Link>
          </div>

          {/* Updated Google Sign-in Button */}
          <div className="flex flex-col gap-2">
            <p className="text-s2 text-grey-900">
              {t("continue")}
            </p>
            <LoginGoogle />
          </div>
        </div>
      </fieldset>
    </form>
  );
};