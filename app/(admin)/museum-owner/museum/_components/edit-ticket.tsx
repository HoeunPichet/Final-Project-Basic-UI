"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Edit } from "iconsax-reactjs"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState, useTransition } from "react"
import { toast } from "sonner" // or your preferred toast library
import { editTicketAction } from "@/action/tickets/ticket-museum-action"
import { EditTicketFormData, editTicketSchema } from "../_lib/validators"
import { revalidateMuseumProfile } from "@/action/tickets/revalidate-museum-profile"

interface EditTicketProps {
    localPrice: number;
    foreignPrice: number;
    totalSlot: number;
}

export function EditTicket({ foreignPrice, localPrice, totalSlot }: EditTicketProps) {
    console.log(" foreignPrice", foreignPrice)
    console.log(" localPrice", localPrice)
    console.log(" totalSlot", totalSlot)

    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()    

    const form = useForm<EditTicketFormData>({
        resolver: zodResolver(editTicketSchema),
        defaultValues: {
            foreignPrice: Number(foreignPrice),
            localPrice: Number(localPrice),
            totalSlot: Number(totalSlot),
        },
    })

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = form

    // Sync form values with props when they change
    useEffect(() => {
        reset({
            foreignPrice: Number(foreignPrice),
            localPrice: Number(localPrice),
            totalSlot: Number(totalSlot),
        });
    }, [foreignPrice, localPrice, totalSlot, reset]);

    const onSubmit = async (data: EditTicketFormData) => {
        startTransition(async () => {
            try {
                const result = await editTicketAction(data)
                console.log("result", result)
                if (result?.status === "CREATED") {
                    await revalidateMuseumProfile()
                    toast.success(result?.message)
                    setOpen(false)
                    reset({
                        foreignPrice: Number(foreignPrice),
                        localPrice: Number(localPrice),
                        totalSlot: Number(totalSlot),
                    });
                } else {
                    toast.error(result?.message)
                }
            } catch (error) {
                toast.error("An unexpected error occurred")
                console.error("Error updating ticket:", error)
            }
        })

    }

    const handleOpenChange = (newOpen: boolean) => {
        if (!isPending) {
            setOpen(newOpen)
            if (!newOpen) {
                reset({
                    foreignPrice: Number(foreignPrice),
                    localPrice: Number(localPrice),
                    totalSlot: Number(totalSlot),
                });
            }
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button size={'sm'} className="px-3 font-normal">
                    <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-sm bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900 pb-3">Edit Ticket</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid w-full gap-5">
                        <div className="grid gap-3">
                            <Label htmlFor="foreignerPrice">Foreigner Price ($)</Label>
                            <Input
                                id="foreignerPrice"
                                placeholder="Enter Price"
                                validationMode="float"
                                {...register("foreignPrice")}
                                disabled={isPending}
                            />
                            {errors.foreignPrice && (
                                <p className="text-sm text-red-500">{errors.foreignPrice.message}</p>
                            )}
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="localPrice">Local Price ($)</Label>
                            <Input
                                id="localPrice"
                                placeholder="Enter Price"
                                validationMode="float"
                                {...register("localPrice")}
                                disabled={isPending}
                            />
                            {errors.localPrice && (
                                <p className="text-sm text-red-500">{errors.localPrice.message}</p>
                            )}
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="totalSlot">Total Slot</Label>
                            <Input
                                id="totalSlot"
                                placeholder="Enter Slot"
                                validationMode="number"
                                {...register("totalSlot")}
                                disabled={isPending}
                            />
                            {errors.totalSlot && (
                                <p className="text-sm text-red-500">{errors.totalSlot.message}</p>
                            )}
                        </div>
                    </div>

                    <DialogFooter className="space-x-3 mt-3">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                size={"md"}
                                variant={"outline"}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            size={"md"}
                            className="px-6"
                            disabled={isPending}
                        >
                            {isPending ? "Saving..." : "Save"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}