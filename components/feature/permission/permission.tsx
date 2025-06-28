// permission.tsx
"use client"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowRight } from "iconsax-reactjs";
import { useTranslations } from "next-intl";

type PermissionProps = {
    triggerButton?: ReactNode;
};

export function Permission({ triggerButton }: PermissionProps) {
    const t = useTranslations("permissionPopup");

    return (
        <Dialog>
            <DialogTrigger asChild >
                {triggerButton || (
                    <Button
                        variant="outline"
                        className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                        Book now
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-md sm:max-w-lg md:max-w-xl lg:max-w-lg mx-auto rounded-2xl shadow-2xl border border-grey-200 bg-white p-0 overflow-hidden [&>button]:text-white [&>button]:hover:text-white [&>button_svg]:text-white">
                {/* Header with primary color accent */}
                <div className="bg-primary-700 p-4 sm:p-6 text-white">
                    <DialogHeader className="text-center">
                        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                            <div className="p-1.5 sm:p-2 bg-white/20 rounded-full">
                                <Lock size={20} className="sm:w-6 sm:h-6 text-white" />
                            </div>
                        </div>
                        <DialogTitle className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">
                            {t("title")}
                        </DialogTitle>
                        <DialogDescription className="text-primary-100 text-xs sm:text-sm leading-relaxed px-2 sm:px-0">
                            {t("description")}
                        </DialogDescription>
                    </DialogHeader>
                </div>

                {/* Content with white background */}
                <div className="p-4 sm:p-6 bg-white dark:bg-gray-800">
                    {/* Image */}
                    <div className="flex justify-center mb-4 sm:mb-6">
                        <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-xl overflow-hidden shadow-lg border-2 border-white">
                            <Image 
                                src="/auth/Secure-login-amico.svg" 
                                alt="Login required" 
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-primary-900/10"></div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="text-center mb-4 sm:mb-6">
                        <p className="text-grey-700 dark:text-grey-300 text-xs sm:text-sm leading-relaxed px-2 sm:px-0">
                            {t("contentDescription")}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2 sm:gap-3">
                        <Link href="/login" className="w-full">
                            <Button 
                                className="w-full bg-primary-700 hover:bg-primary-800 text-white font-semibold py-2.5 sm:py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 text-sm sm:text-base"
                            >
                                <span>{t("loginButton")}</span>
                                <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px] ml-1 sm:ml-2" />
                            </Button>
                        </Link>
                        
                        <Link href="/register" className="w-full">
                            <Button 
                                variant="outline"
                                className="w-full border-primary-200 text-primary-700 hover:bg-primary-50 hover:border-primary-300 font-medium py-2.5 sm:py-3 rounded-xl transition-all duration-200 text-sm sm:text-base"
                            >
                                {t("registerButton")}
                            </Button>
                        </Link>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-3 sm:mt-4 text-center">
                        <p className="text-xs text-grey-500 dark:text-grey-400 px-2 sm:px-0">
                            {t("additionalInfo")}
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
