"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft2, Key } from "iconsax-reactjs";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createNewPasswordSchema, newPasswordSchema } from "../_lib/validators";
import { resetForgotPasswordActions } from "@/action/auth/reset-forgot-password-action";
import { toast } from "sonner";
import LoadingForm from "@/components/feature/loading/loading-form";
import { useTranslations } from "next-intl";

interface NewPasswordFormProps {
    token: string;
}

type NewPasswordFormData = z.infer<typeof newPasswordSchema>;
export const NewPasswordForm: React.FC<NewPasswordFormProps> = ({ token }) => {
    const [isLoading, setIsLoading] = useState(false);
    const t = useTranslations("newPasswordPage");
    const newPasswordSchema = createNewPasswordSchema(t);
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<NewPasswordFormData>({
        resolver: zodResolver(newPasswordSchema),
        mode: "onChange",
        reValidateMode: "onChange",
    });

    const onSubmit = async (data: NewPasswordFormData) => {
        setIsLoading(true);

        try {
            const result = await resetForgotPasswordActions({
                token,
                newPassword: data.password,
            });
            if (result?.data?.status === "OK") {
                toast.success(result?.data?.message)
                router.push("/login")
            } else {
                toast.error(result?.data?.errors?.message || result?.data?.errors?.newPassword)
            }
            // 

            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full h-screen lg:h-auto flex flex-col justify-center lg:justify-start lg:pt-16"
        >
            <fieldset className="flex flex-col gap-6 sm:gap-8 lg:gap-10 relative z-10">
                <Link href="/login">
                    <button
                        type="button"
                        className="text-grey-700 cursor-pointer -translate-x-1 hover:text-grey-900 flex items-center gap-2 text-sm sm:text-base lg:text-lg"
                    >
                        <ArrowLeft2 className="text-start" />
                       {t("back")}
                    </button>
                </Link>

                <div className="flex flex-col gap-3 lg:gap-4">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-3xl text-red-700 font-bold">
                       {t("newPass")}
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-grey-900">{t("message")}</p>
                </div>

                <div className="flex flex-col w-full gap-3 lg:gap-4">
                    <Label htmlFor="password" className="text-sm sm:text-base lg:text-lg font-medium">
                        {t("label1")}
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        {...register("password")}
                        placeholder={t("placeholder1")}
                        startIcon={<Key className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-gray-400" />}
                        togglePassword={true}
                        className="h-12 text-sm sm:text-base lg:text-lg"
                    />
                    {errors.password && (
                        <span className="text-red-600 text-xs sm:text-sm lg:text-base">{errors.password.message}</span>
                    )}
                </div>

                <div className="flex flex-col w-full gap-3 lg:gap-4">
                    <Label htmlFor="confirmPassword" className="text-sm sm:text-base lg:text-lg font-medium">
                        {t("label2")}
                    </Label>
                    <Input
                        id="confirmPassword"
                        type="password"
                        {...register("confirmPassword")}
                        placeholder= {t("placeholder2")}
                        startIcon={<Key className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-gray-400" />}
                        togglePassword={true}
                        className="h-12 text-sm sm:text-base lg:text-lg"
                    />
                    {errors.confirmPassword && (
                        <span className="text-red-600 text-xs sm:text-sm lg:text-base">{errors.confirmPassword.message}</span>
                    )}
                </div>

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="h-12 text-sm sm:text-base lg:text-lg font-medium mt-4 lg:mt-6"
                >
                    {isLoading ? <LoadingForm title="Submiting..." /> : `${t("submit")}`}
                </Button>
            </fieldset>
        </form>
    );
};