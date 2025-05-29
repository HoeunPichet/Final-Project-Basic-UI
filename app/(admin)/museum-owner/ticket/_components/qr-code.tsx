"use client";

import Innercard from "@/components/feature/card/inner-card";
import { Button } from "@/components/ui/button";
import { Camera, CloseCircle, Scan } from "iconsax-reactjs";
import Image from "next/image";
import { FC, useState, useRef} from "react";
import { SearchCode } from "./search-code";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

export const QRCode: FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasCamera, setHasCamera] = useState(false);
    const [error, setError] = useState("");
    const videoRef = useRef<HTMLVideoElement>(null);

    const startCamera = async () => {
        try {
            setError("");
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true, // Simple - just get any available camera (laptop camera)
            });

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
                setHasCamera(true);
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError(
                "Unable to access camera. Please allow camera permissions."
            );
            setHasCamera(false);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = (
                videoRef.current.srcObject as MediaStream
            ).getTracks();
            tracks.forEach((track) => track.stop());
            videoRef.current.srcObject = null;
        }
        setHasCamera(false);
    };

    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (open) {
            startCamera();
        } else {
            stopCamera();
            setError("");
        }
    };

    return (
        <Innercard className="col-span-2 content-start gap-5">
            <div className="flex items-center gap-3">
                <Camera size={24} className="[&>*]:stroke-grey-900" />
                <h6 className="text-s1 text-grey-900">
                    QR Code Ticket Validation
                </h6>
            </div>
            <p className="text-p2 text-grey-600">
                Visitors are required to present their QR code at the entrance.
                Please scan the QR code using the camera or scanner device to
                validate the ticket. The ticket information will be shown
                immediately after scanning.
            </p>
            <Image
                src={"/qr/scan-qr.jpg"}
                className="object-cover w-36 h-auto mx-auto py-8"
                width={145}
                height={185}
                alt="Scan QR"
            />
            <div className="flex w-full justify-end">
                <div className="flex gap-5">
                    <SearchCode />
                    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                        <DialogTrigger asChild>
                            <Button size={"sm"} className="px-3 font-normal">
                                <Scan
                                    size={16}
                                    color="#fff"
                                    className="[&>*]:stroke-2 text-p4"
                                />
                                Scan QR
                            </Button>
                        </DialogTrigger>
                        <DialogContent
                            className="sm:max-w-2xl bg-white [&>button]:hidden"
                            onPointerDownOutside={(e) => e.preventDefault()}
                            onEscapeKeyDown={(e) => e.preventDefault()}
                        >
                            <DialogHeader>
                                <div className="flex justify-end">
                                    <DialogClose asChild>
                                        <CloseCircle className="hover:cursor-pointer [&>*]:stroke-primary-700" />
                                    </DialogClose>
                                </div>
                                <DialogTitle className="text-s1 text-center text-grey-900 pb-3">
                                    Scan QR Code
                                </DialogTitle>
                                <DialogDescription className="text-p1 text-center text-grey-800">
                                    Position the QR code in front of the camera
                                </DialogDescription>
                            </DialogHeader>

                            <div className="px-6 pb-6">
                                {error ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Camera
                                                size={32}
                                                className="text-red-500"
                                            />
                                        </div>
                                        <p className="text-red-600 mb-4 text-sm">
                                            {error}
                                        </p>
                                        <Button
                                            onClick={startCamera}
                                            size="sm"
                                            className="bg-blue-600 hover:bg-blue-700"
                                        >
                                            Try Again
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="relative">
                                        <video
                                            ref={videoRef}
                                            className="w-full h-80 bg-black rounded-lg object-cover"
                                            playsInline
                                            muted
                                            autoPlay
                                        />

                                        {/* QR Code scanning frame overlay */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-48 h-48 border-2 border-white rounded-lg relative">
                                                <div className="absolute inset-0 border-2 border-yellow-400 rounded-lg"></div>
                                                {/* Corner indicators */}
                                                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-yellow-400"></div>
                                                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-yellow-400"></div>
                                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-yellow-400"></div>
                                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-yellow-400"></div>
                                            </div>
                                        </div>

                                        {/* Instructions */}
                                        <div className="absolute bottom-4 left-0 right-0 text-center">
                                            <div className="bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg mx-auto inline-block">
                                                <p className="text-sm">
                                                    Hold QR code within the
                                                    yellow frame
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {hasCamera && !error && (
                                    <div className="mt-4 text-center">
                                        <p className="text-sm text-grey-600">
                                            Camera is ready - position QR code
                                            in the frame above
                                        </p>
                                    </div>
                                )}
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </Innercard>
    );
};
