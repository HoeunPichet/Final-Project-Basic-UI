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

type PermissionProps = {
    triggerButton?: ReactNode;
};

export function Permission({ triggerButton }: PermissionProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {triggerButton || (
                    <Button
                        variant="outline"
                        className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                        Book now
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="max-w-sm rounded-xl shadow-2xl border border-gray-200 bg-white p-6 dark:bg-gray-800 dark:border-gray-700 sm:max-w-md sm:p-8">
                <DialogHeader className="text-center mb-2">
                    <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center justify-center gap-2">
                        <span className="text-lg">🔒</span>
                        Login Required
                    </DialogTitle>
                    <DialogDescription className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        <Image src={"/images/unauthorize.jpg"} alt={"permission"} width={500} height={500} />
                        Please log in to book your ticket.
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
