"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Scan } from "iconsax-reactjs";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect, useState, useRef } from "react";
import {VerifyCodeMessage} from "@/app/(admin)/museum-owner/ticket/_components/verify-code-message";

export function ScanQR() {
    const [scanResult, setScanResult] = useState<string | null>(null);
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [isVerifyOpen, setIsVerifyOpen] = useState(false);
    const scannerRef = useRef<Html5QrcodeScanner | null>(null);

    useEffect(() => {
        if (isScannerOpen && !scanResult) {
            const timer = setTimeout(() => {
                const element = document.getElementById("reader");
                if (element && !scannerRef.current) {
                    scannerRef.current = new Html5QrcodeScanner(
                        "reader",
                        {
                            qrbox: { width: 250, height: 250 },
                            fps: 5,
                            rememberLastUsedCamera: true,
                            showTorchButtonIfSupported: true,
                        },
                        false
                    );

                    function success(result: string) {
                        if (scannerRef.current) {
                            scannerRef.current.clear().catch(console.error);
                            scannerRef.current = null;
                        }
                        setScanResult(result);
                        setIsScannerOpen(false); // Close scanner dialog
                        setIsVerifyOpen(true); // Open verify dialog
                    }

                    function error(err: string) {
                        console.warn(err);
                    }

                    scannerRef.current.render(success, error);
                }
            }, 100);

            return () => clearTimeout(timer);
        }

        if ((!isScannerOpen || scanResult) && scannerRef.current) {
            scannerRef.current.clear().catch(console.error);
            scannerRef.current = null;
        }
    }, [isScannerOpen, scanResult]);

    const handleScanAnother = () => {
        setScanResult(null);
        setIsVerifyOpen(false);
        setIsScannerOpen(true); // Reopen scanner
    };

    return (
        <>
            <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
                <DialogTrigger asChild>
                    <Button size="sm" className="px-3 font-normal">
                        <Scan
                            size={16}
                            color="#fff"
                            className="[&>*]:stroke-2 text-p4"
                        />
                        Scan QR
                    </Button>
                </DialogTrigger>
                <DialogContent
                    className="sm:max-w-md bg-white"
                    onPointerDownOutside={(e) => e.preventDefault()}
                    onEscapeKeyDown={(e) => e.preventDefault()}
                >
                    <DialogHeader>
                        <DialogTitle className="text-center text-s2 text-grey-900 pb-3">
                            Scan QR
                        </DialogTitle>
                        <DialogDescription className="text-center text-p1 text-grey-800">
                            Position the QR code in front of the camera
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid w-full gap-4">
                        <div
                            id="reader"
                            style={{ width: "100%", minHeight: "350px" }}
                        ></div>
                    </div>
                </DialogContent>
            </Dialog>

            <VerifyCodeMessage
                scan={true}
                code={scanResult || ""}
                open={isVerifyOpen}
                onOpenChange={(val) => {
                    setIsVerifyOpen(val);
                    if (!val) {
                        setScanResult(null); // Reset after verifying
                    }
                }}
                onScanAnother={handleScanAnother}
            />
        </>
    );
}
