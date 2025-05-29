"use client"

import Innercard from "@/components/feature/card/inner-card";
import { CloseCircle, EmptyWallet } from "iconsax-reactjs";
import { AddAccount } from "./add-account";

export function WebillForm() {
    return (
        <>
            <Innercard>
                <div className="grid w-full gap-5">
                    <div className="flex gap-5 items-center justify-between w-full">
                        <div className="grid gap-1">
                            <div className="flex items-center gap-2">
                                <EmptyWallet size={28} className="[&>*]:stroke-grey-900" />
                                <h4 className="text-h4 text-grey-900">WeBill365 Information</h4>
                            </div>
                            <p className="text-p1 text-grey-600">Manage Webill Information for room payment</p>
                        </div>
                        <AddAccount />
                    </div>
                    <div className="border border-grey-400 bg-grey-50 rounded-md p-5 flex items-center gap-5">
                        <CloseCircle size={45} className="[&>*]:stroke-primary-700" />
                        <div className="grid gap-1">
                            <h6 className="text-s1 text-grey-900">Not connected</h6>
                            <p className="text-p1 text-grey-600">Your account is not connected for payment yet. Please connect your account now with WeBill365.</p>
                        </div>
                    </div>
                </div>
            </Innercard>
        </>
    );
}
