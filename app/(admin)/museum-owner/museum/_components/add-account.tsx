/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Key, Link, MoneyForbidden, User, TickCircle } from "iconsax-reactjs"
import Image from "next/image"
import { toast } from "sonner"
import { webillAction } from "@/action/webill/webill.-action"

// Zod validation schema
const webillSchema = z.object({
    accountName: z.string().min(1, "Account Name is required"),
    parentAccountNo: z.string().min(1, "Account No is required"),
    clientId: z.string().min(1, "Client ID is required"),
    clientSecret: z.string().min(1, "Client Secret is required"),
})

type WebillFormData = z.infer<typeof webillSchema>

interface AddAccountProps {
    isConnected?: boolean;
    onConnectionSuccess?: () => void;
    onDisconnect?: () => void;
}

export function AddAccount({ isConnected = false, onConnectionSuccess, onDisconnect }: AddAccountProps) {
    const [open, setOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [localConnected, setLocalConnected] = useState(false)

    // Initialize React Hook Form with Zod resolver
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        watch
    } = useForm<WebillFormData>({
        resolver: zodResolver(webillSchema),
        defaultValues: {
            accountName: "",
            parentAccountNo: "",
            clientId: "",
            clientSecret: "",
        },
    })

    // Form submission handler
    const onSubmit = async (data: WebillFormData) => {
        setIsSubmitting(true)
        try {
            const response = await webillAction({
                clientId: data.clientId,
                clientSecret: data.clientSecret,
                accountName: data.accountName,
                parentAccountNo: data.parentAccountNo,
            })
            console.log("response", response)
            
            if (response?.status === "OK") {
                toast.success("WeBill365 account connected successfully!")
                reset()
                setOpen(false)
                
                // Notify parent component
                if (onConnectionSuccess) {
                    onConnectionSuccess()
                }
            } else {
                toast.error(response?.message || "Failed to connect WeBill365 account")
            }
        } catch (error) {
            toast.error("Failed to connect WeBill365 account")
            console.error("Error:", error)
        } finally {
            setIsSubmitting(false)
        }
    }

    // Handle dialog close
    const handleDialogClose = (open: boolean) => {
        setOpen(open)
        if (!open) {
            reset()
        }
    }

    // Handle disconnect button click
    const handleDisconnectClick = () => {
        if (onDisconnect) {
            onDisconnect()
        }
        toast.success("WeBill365 account disconnected")
    }

    return (
        <>
            {/* Show disconnect button when connected, connect button when not connected */}
            {isConnected ? (
                <Button 
                    size={'md'} 
                    className="bg-red-100 text-red-700 hover:bg-red-200"
                    onClick={handleDisconnectClick}
                >
                    <Link size={20} />
                    Disconnect
                </Button>
            ) : (
                <Dialog open={open} onOpenChange={handleDialogClose}>
                    <DialogTrigger asChild>
                        <Button size={'md'} className="bg-grey-300">
                            <Link size={20} />
                            Connect WeBill365
                        </Button>
                    </DialogTrigger>
                    <DialogContent
                        className="max-h-screen overflow-auto sm:max-w-lg bg-white"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                    >
                        <DialogHeader>
                            <DialogTitle className="text-center text-grey-900">
                                <Image src={"/banner/webill365_logo.svg"} width={20} height={40} alt="webill" className="w-28" />
                            </DialogTitle>
                            <DialogDescription className="text-p1 text-grey-600 pb-3">
                                Enter the correct info below to change WeBill365 account
                            </DialogDescription>
                        </DialogHeader>
                        
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="grid w-full gap-5">
                                <div className="grid gap-2">
                                    <Label>Account Name <span className="text-red-500">*</span></Label>
                                    <Input
                                        placeholder="Enter Account Name"
                                        startIcon={<User className="h-5 w-5 text-gray-400" />}
                                        {...register("accountName")}
                                    />
                                    {errors.accountName && (
                                        <p className="text-sm text-red-500">{errors.accountName.message}</p>
                                    )}
                                </div>
                                
                                <div className="grid gap-2">
                                    <Label>Account No <span className="text-red-500">*</span></Label>
                                    <Input
                                        type="password"
                                        placeholder="Enter Account No"
                                        startIcon={<MoneyForbidden className="h-5 w-5 text-gray-400" />}
                                        togglePassword={true}
                                        validationMode="number"
                                        {...register("parentAccountNo")}
                                    />
                                    {errors.parentAccountNo && (
                                        <p className="text-sm text-red-500">{errors.parentAccountNo.message}</p>
                                    )}
                                </div>
                                
                                <div className="grid gap-2">
                                    <Label>Client ID <span className="text-red-500">*</span></Label>
                                    <Input
                                        placeholder="Enter Client ID"
                                        startIcon={<User className="h-5 w-5 text-gray-400" />}
                                        {...register("clientId")}
                                    />
                                    {errors.clientId && (
                                        <p className="text-sm text-red-500">{errors.clientId.message}</p>
                                    )}
                                </div>
                                
                                <div className="grid gap-2">
                                    <Label>Client Secret <span className="text-red-500">*</span></Label>
                                    <Input
                                        type="password"
                                        placeholder="Enter Client Secret"
                                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                                        togglePassword={true}
                                        {...register("clientSecret")}
                                    />
                                    {errors.clientSecret && (
                                        <p className="text-sm text-red-500">{errors.clientSecret.message}</p>
                                    )}
                                </div>
                            </div>
                            
                            <DialogFooter className="space-x-3 mt-3">
                                <Button
                                    type="submit"
                                    className="px-6 w-full"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Submitting..." : "Submit"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}