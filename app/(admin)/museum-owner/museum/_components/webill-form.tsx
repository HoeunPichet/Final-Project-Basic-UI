"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import Innercard from "@/components/feature/card/inner-card";
import { CloseCircle, EmptyWallet, TickCircle } from "iconsax-reactjs";
import { AddAccount } from "./add-account";

export function WebillForm() {
    const [isConnected, setIsConnected] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Initialize connection status from URL parameter
    useEffect(() => {
        const connected = searchParams.get('webill_connected');
        setIsConnected(connected === 'true');
    }, [searchParams]);

    // Handle successful connection
    const handleConnectionSuccess = () => {
        setIsConnected(true);
        // Update URL to reflect connection status
        const params = new URLSearchParams(searchParams);
        params.set('webill_connected', 'true');
        router.push(`?${params.toString()}`, { scroll: false });
    };

    // Handle disconnection
    const handleDisconnect = () => {
        setIsConnected(false);
        // Remove connection parameter from URL
        const params = new URLSearchParams(searchParams);
        params.delete('webill_connected');
        const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname;
        router.push(newUrl, { scroll: false });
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