"use client";

import { useState } from "react";
import Innercard from "@/components/feature/card/inner-card";
import { CloseCircle, EmptyWallet, TickCircle } from "iconsax-reactjs";
import { AddAccount } from "./add-account";
import { webillDeleteAction } from "@/action/webill/webill-delete-action";
import { toast } from "sonner";

export function WebillForm() {
    const [isConnected, setIsConnected] = useState(false);

    // Handle successful connection
    const handleConnectionSuccess = () => {
        setIsConnected(true);
    };

    // Handle disconnection
    const handleDisconnect = async () => {
        try {
            const response = await webillDeleteAction();
            console.log("response" , response)
            if (response?.status === "OK") {
                setIsConnected(false);
                toast.success("WeBill365 account disconnected successfully!");
            } else {
                toast.error(response?.message || "Failed to disconnect WeBill365 account");
            }
        } catch (error) {
            toast.error("Failed to disconnect WeBill365 account");
            console.error("Error:", error);
        }
    };

    return (
        <Innercard>
            <div className="grid w-full gap-5">
                <div className="flex gap-5 items-center justify-between w-full">
                    <div className="grid gap-1">
                        <div className="flex justify-between w-full">
                            <EmptyWallet size={28} className="[&>*]:stroke-grey-900" />
                            <h4 className="text-h4 text-grey-900">WeBill365 Information</h4>
                        </div>
                        <p className="text-p1 text-grey-600">Manage Webill Information for room payment</p>
                    </div>
                    <AddAccount
                        isConnected={isConnected}
                        onConnectionSuccess={handleConnectionSuccess}
                        onDisconnect={handleDisconnect}
                    />
                </div>

                {!isConnected && (
                    <div className="border border-grey-400 bg-grey-50 rounded-md p-5 flex items-center gap-5">
                        <CloseCircle size={45} className="[&>*]:stroke-primary-700" />
                        <div className="grid gap-1">
                            <h6 className="text-s1 text-grey-900">Not connected</h6>
                            <p className="text-p1 text-grey-600">Please connect your WeBill365 account in order to receive monthly payments from renters.</p>
                        </div>
                    </div>
                )}

                {isConnected && (
                    <div className="border border-grey-400 bg-grey-50 rounded-md p-5 flex items-center gap-5">
                        <TickCircle size={45} className="[&>*]:stroke-green" />
                        <div className="grid gap-1">
                            <h6 className="text-s1 text-grey-900">Account Connected</h6>
                            <p className="text-p1 text-grey-600">Your account is successfully connected for payment. You can now receive monthly payments from renters.</p>
                        </div>
                    </div>
                )}
            </div>
        </Innercard>
    );
}