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
import { toast } from "sonner"
import { editTicketAction } from "@/action/tickets/ticket-museum-action"
import { EditTicketFormData, editTicketSchema } from "../_lib/validators"
import { revalidateMuseumProfile } from "@/action/tickets/revalidate-museum-profile"

interface EditTicketProps {
    localPrice: number;
    foreignPrice: number;
    totalSlot: number;
}

export function EditTicket({ foreignPrice, localPrice, totalSlot }: EditTicketProps) {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()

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
        setValue,
        trigger
    } = form

    // Sync form values with props when they change
    useEffect(() => {
        if (open) { // Only reset when dialog is open
            setValue("foreignPrice", Number(foreignPrice) || 0)
            setValue("localPrice", Number(localPrice) || 0)
            setValue("totalSlot", Number(totalSlot) || 1)
            // Trigger validation after setting values
            trigger()
        }
    }, [foreignPrice, localPrice, totalSlot, open, setValue, trigger])

    const onSubmit = async (data: EditTicketFormData) => {
        console.log("Form data being submitted:", data)

        // Manual validation check
        const validationResult = editTicketSchema.safeParse(data)
        if (!validationResult.success) {
            console.log("Validation errors:", validationResult.error.errors)
            validationResult.error.errors.forEach(error => {
                toast.error(`${error.path.join('.')}: ${error.message}`)
            })
            return
        }

        startTransition(async () => {
            try {
                const result = await editTicketAction(data)
                console.log("result", result)
                if (result?.status === "CREATED") {
                    await revalidateMuseumProfile()
                    toast.success(result?.message)
                    setOpen(false)
                } else {
                    toast.error(result?.errors?.message)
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
            if (newOpen) {
                // Reset form when opening dialog
                reset({
                    foreignPrice: Number(foreignPrice) || 0,
                    localPrice: Number(localPrice) || 0,
                    totalSlot: Number(totalSlot) || 1,
                })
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
                            <Label htmlFor="foreignPrice">Foreigner Price ($)</Label>
                            <Input
                                id="foreignPrice"
                                placeholder="Enter Price"
                                validationMode="float"
                                type="text"
                                step="0.01"
                                min="0"
                                {...register("foreignPrice", {
                                    valueAsNumber: true,
                                    setValueAs: (v) => v === "" ? undefined : Number(v)
                                })}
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
                                validationMode="float"
                                placeholder="Enter Price"
                                type="text"
                                step="0.01"
                                min="0"
                                {...register("localPrice", {
                                    valueAsNumber: true,
                                    setValueAs: (v) => v === "" ? undefined : Number(v)
                                })}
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
                                type="text"
                                validationMode="float"

                                min="1"
                                step="1"
                                {...register("totalSlot", {
                                    valueAsNumber: true,
                                    setValueAs: (v) => v === "" ? undefined : Number(v)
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