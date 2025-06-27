"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
    DialogFooter,
} from "@/components/ui/dialog";
import { CloseCircle, TickCircle } from "iconsax-reactjs";
import { useEffect, useState, useCallback } from "react";
import { verifyCode } from "@/action/code/verify-code";

// VerifyCodeMessage Component
type VerifyCodeMessageProps = {
    code: string;
    open: boolean;
    scan: boolean;
    onOpenChange: (value: boolean) => void;
    onScanAnother: () => void;
};

export const VerifyCodeMessage = ({ code, open, scan, onOpenChange, onScanAnother }: VerifyCodeMessageProps) => {
    const [loading, setLoading] = useState(false);
    const [successFlag, setSuccessFlag] = useState<boolean | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const handleVerifyCode = useCallback(async () => {
        if (!code.trim()) {
            setSuccessFlag(false);
            setMessage("Please enter a valid code.");
            return;
        }

        setLoading(true);
        setSuccessFlag(null);
        setMessage(null);

        try {
            const { success, message, error } = await verifyCode(code);
            setSuccessFlag(success);
            setMessage(success ? message : error || "Unknown error occurred");
        } catch {
            setSuccessFlag(false);
            setMessage("An error occurred while verifying the code.");
        } finally {
            setLoading(false);
        }
    }, [code]);

    useEffect(() => {
        if (open) {
            handleVerifyCode();
        }
    }, [open, handleVerifyCode]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="sm:max-w-sm bg-white"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader className="flex flex-col justify-center items-center gap-3 pb-2">
                    {loading ? null : successFlag === true ? (
                        <TickCircle size="60" color="var(--color-green)" variant="Bold" />
                    ) : successFlag === false ? (
                        <CloseCircle size="60" color="var(--color-primary-700)" variant="Bold" />
                    ) : null}
                    <DialogTitle className={`text-2xl text-center ${successFlag ? "text-green" : "text-primary-700"}`}>
                        {loading
                            ? "Verifying..."
                            : successFlag === true
                                ? "Ticket Validated"
                                : successFlag === false
                                    ? "Ticket Invalid"
                                    : ""}
                    </DialogTitle>
                </DialogHeader>

                <div className="text-charcoal text-center">
                    {loading ? (
                        <p>Verifying your code...</p>
                    ) : message ? (
                        <p>{message}</p>
                    ) : null}
                </div>

                <DialogFooter>
                    <div className="w-full flex justify-center gap-2 pt-2">
                        { !loading &&
                            <Button variant="outline" size="md"
                                    className={`px-7 text-s2 ${successFlag ? "text-green border-green hover:text-white hover:bg-green" : "text-primary-700"}`}
                                    onClick={onScanAnother} disabled={loading} >
                                { scan ? "Scan Another" : "Find Another" }
                            </Button>
                        }
                        <DialogClose asChild>
                            <Button
                                size="md"
                                className={`px-7 text-s2 ${
                                    successFlag === true
                                        ? "bg-green hover:bg-dark-green"
                                        : successFlag === false
                                            ? "bg-primary-700"
                                            : "bg-grey-500"
                                } text-white`}
                                disabled={loading}
                            >
                                {loading ? "Loading..." : successFlag ? "Done" : "Close"}
                            </Button>
                        </DialogClose>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
