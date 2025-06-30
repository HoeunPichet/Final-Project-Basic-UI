"use client";

import { tourStatusAction } from "@/action/tour/tour-status";
import { statusWebillAction } from "@/action/webill/status -payment-action";
import { useEffect, useState, useTransition } from "react";

interface PaymentStatusCheckerProps {
    tourId: string;
    billNo: string;
    token: string;
}

export function PaymentStatusChecker({ tourId, billNo, token }: PaymentStatusCheckerProps) {
    
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [currentStatus, setCurrentStatus] = useState<string>("");
    const [isPending, startTransition] = useTransition();
    console.log("isPending" , isPending);
    // Function to create tour booking after payment confirmation
    const createTourBookingAfterPayment = async () => {
        try {
            setStatusMessage("Payment confirmed! Updating tour status...");
            
            // Submit tourId to server action
            const tourStatusResponse = await tourStatusAction(tourId);
            
            if (tourStatusResponse?.status === "OK") {
                setStatusMessage("✅ Tour status updated successfully! Your booking is confirmed.");
                setIsSubmitted(true);
                console.log("Tour status updated successfully!");
            } else {
                setStatusMessage("❌ Failed to update tour status. Please contact support.");
                console.error("Failed to update tour status:", tourStatusResponse?.message);
            }
        } catch (error) {
            setStatusMessage("❌ Error updating tour status. Please contact support.");
            console.error("Error updating tour status:", error);
        }
    };

    useEffect(() => {
        // Debug logging to check if useEffect runs
        console.log("useEffect triggered with:", { billNo, token, tourId, isSubmitted });
        
        // Only start checking status if we have required data and not already submitted
        if (!billNo || !token || !tourId || isSubmitted) {
            console.log("useEffect early return due to missing data or already submitted");
            return;
        }

        // Set initial message
        setStatusMessage("🔄 Starting payment status check...");
        
        const interval = setInterval(() => {
            console.log("Checking payment status...");
            
            startTransition(async () => {
                try {
                    // FIXED: Use the actual billNo prop instead of hardcoded value
                    const result = await statusWebillAction({ 
                        bill_no: [billNo], // Use the actual billNo prop
                        token 
                    });
                    
                    console.log("Payment status result:", result);
                    const data = result?.data || [];

                    if (data.length > 0) {
                        const status = data[0].status_name;
                        setCurrentStatus(status);
                        
                        console.log("Current payment status:", status);
                        
                        if (status === "Paid") {
                            // Payment is confirmed, update tour status
                            console.log("Payment confirmed! Clearing interval and updating tour status");
                            clearInterval(interval);
                            
                            // Create tour booking after payment confirmation
                            await createTourBookingAfterPayment();
                        } else {
                            setStatusMessage(`⏳ Waiting for payment... Current status: ${status}`);
                        }
                    } else {
                        console.log("No payment data received");
                        setStatusMessage("⏳ Waiting for payment data...");
                    }
                } catch (error) {
                    console.error("Error checking payment status:", error);
                    setStatusMessage("⚠️ Error checking payment status");
                }
            });
        }, 10000); // Check every 10 seconds

        // Cleanup function
        return () => {
            console.log("Cleaning up payment status checker interval");
            clearInterval(interval);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [billNo, token, tourId, isSubmitted]); // Dependencies are correct

    // Don't render anything if no tourId
    if (!tourId) {
        console.log("No tourId provided, not rendering component");
        return null;
    }

    return (
        <div className="fixed top-4 right-4 z-50">
            {statusMessage && (
                <div 
                    className={`px-4 py-2 rounded-lg shadow-lg max-w-sm ${
                        statusMessage.includes("✅") 
                            ? "bg-green-100 text-green-800 border border-green-200" 
                            : statusMessage.includes("❌") || statusMessage.includes("⚠️")
                            ? "bg-red-100 text-red-800 border border-red-200"
                            : "bg-blue-100 text-blue-800 border border-blue-200"
                    }`}
                >
                    <div className="text-sm font-medium">
                        {statusMessage}
                    </div>
                    {!isSubmitted && currentStatus.toLowerCase() !== "paid" && (
                        <div className="text-xs mt-1 opacity-75">
                            Checking every 10 seconds...
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}