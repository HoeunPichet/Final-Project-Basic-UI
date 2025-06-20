// "use client"
//
// import { Button } from "@/components/ui/button"
// import {
//     Dialog,
//     DialogClose,
//     DialogContent,
//     DialogFooter,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
// } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Edit } from "iconsax-reactjs"
//
// export function EditTicket() {
//     return (
//         <Dialog>
//             <DialogTrigger asChild>
//                 <Button size={'sm'} className="px-3 font-normal">
//                     <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
//                     Edit
//                 </Button>
//             </DialogTrigger>
//             <DialogContent
//                 className="sm:max-w-sm bg-white [&>button]:hidden"
//                 onPointerDownOutside={(e) => e.preventDefault()}
//                 onEscapeKeyDown={(e) => e.preventDefault()}
//             >
//                 <DialogHeader>
//                     <DialogTitle className="text-center text-grey-900 pb-3">Edit Ticket</DialogTitle>
//                 </DialogHeader>
//                 <div className="grid w-full gap-5">
//                     <div className="grid gap-3">
//                         <Label>Foreigner Price ($)</Label>
//                         <Input placeholder="Enter Foreigner Price" validationMode="float"/>
//                     </div>
//                     <div className="grid gap-3">
//                         <Label>Local Price ($)</Label>
//                         <Input placeholder="Enter Local Price" validationMode="float"/>
//                     </div>
//                     <div className="grid gap-3">
//                         <Label>Ticket Slot</Label>
//                         <Input placeholder="Enter Ticket Slot" validationMode="number"/>
//                     </div>
//                 </div>
//                 <DialogFooter className="space-x-3 mt-3">
//                     <DialogClose asChild>
//                         <Button size={"md"} variant={"outline"}>Cancel</Button>
//                     </DialogClose>
//                     <DialogClose asChild>
//                         <Button size={"md"} className="px-6">Save</Button>
//                     </DialogClose>
//                 </DialogFooter>
//             </DialogContent>
//         </Dialog>
//     )
// }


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
import { useState, useTransition, useCallback } from "react"
import { toast } from "sonner"
import { editTicketAction } from "@/action/tickets/ticket-museum-action"
import { revalidateMuseumProfile } from "@/action/tickets/revalidate-museum-profile"
import {EditTicketFormData, editTicketSchema} from "@/app/(admin)/museum-owner/museum/_lib/validators";

interface EditTicketProps {
    localPrice: number;
    foreignPrice: number;
    totalSlot: number;
    // Add a unique identifier to prevent cross-component interference
    ticketId?: string | number;
}

export function EditTicket({ foreignPrice, localPrice, totalSlot, ticketId }: EditTicketProps) {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()

    // Create a unique form instance for each component
    const form = useForm<EditTicketFormData>({
        resolver: zodResolver(editTicketSchema),
        mode: "onChange",
        defaultValues: {
            foreignPrice: Number(foreignPrice) || 0,
            localPrice: Number(localPrice) || 0,
            totalSlot: Number(totalSlot) || 1,
        },
    })

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = form

    const onSubmit = useCallback(async (data: EditTicketFormData) => {
        startTransition(async () => {
            try {
                // Include ticketId in the data if available
                const submitData = ticketId ? { ...data, ticketId } : data;
                const result = await editTicketAction(submitData)

                if (result?.status === "CREATED") {
                    await revalidateMuseumProfile()
                    toast.success(result?.message)
                    setOpen(false)
                    // Reset form after successful submission
                    reset()
                } else {
                    toast.error(result?.errors?.message || "Failed to update ticket")
                }
            } catch (error) {
                console.error("Edit ticket error:", error)
                toast.error("An unexpected error occurred")
            }
        })
    }, [ticketId, reset])

    const handleOpenChange = useCallback((newOpen: boolean) => {
        if (isPending) return; // Prevent opening/closing during pending state

        setOpen(newOpen)

        if (newOpen) {
            // Reset form with current props values when opening
            reset({
                foreignPrice: Number(foreignPrice) || 0,
                localPrice: Number(localPrice) || 0,
                totalSlot: Number(totalSlot) || 1,
            })
        } else {
            // Reset form when closing to clear any changes
            reset()
        }
    }, [isPending, foreignPrice, localPrice, totalSlot, reset])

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
                onPointerDownOutside={(e) => isPending && e.preventDefault()}
                onEscapeKeyDown={(e) => isPending && e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900 pb-3">
                        Edit Ticket {ticketId && `#${ticketId}`}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid w-full gap-5">
                        <div className="grid gap-3">
                            <Label htmlFor={`foreignPrice-${ticketId}`}>Foreigner Price ($)</Label>
                            <Input
                                id={`foreignPrice-${ticketId}`}
                                placeholder="Enter Foreign Price"
                                type="number"
                                step="0.01"
                                min="0"
                                {...register("foreignPrice", {
                                    valueAsNumber: true,
                                })}
                                disabled={isPending}
                            />
                            {errors.foreignPrice && (
                                <p className="text-sm text-red-500">{errors.foreignPrice.message}</p>
                            )}
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor={`localPrice-${ticketId}`}>Local Price ($)</Label>
                            <Input
                                id={`localPrice-${ticketId}`}
                                placeholder="Enter Local Price"
                                type="number"
                                step="0.01"
                                min="0"
                                {...register("localPrice", {
                                    valueAsNumber: true,
                                })}
                                disabled={isPending}
                            />
                            {errors.localPrice && (
                                <p className="text-sm text-red-500">{errors.localPrice.message}</p>
                            )}
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor={`totalSlot-${ticketId}`}>Total Slot</Label>
                            <Input
                                id={`totalSlot-${ticketId}`}
                                placeholder="Enter Ticket Slot"
                                type="number"
                                min="1"
                                step="1"
                                {...register("totalSlot", {
                                    valueAsNumber: true,
                                })}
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
                                onClick={() => setOpen(false)}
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
