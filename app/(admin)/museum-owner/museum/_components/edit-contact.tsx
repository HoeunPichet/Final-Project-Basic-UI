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
import { contactNumberAction } from "@/action/contacts/contact-number-action"
import { ContactNumberFormData, contactNumberSchema } from "../_lib/validators"

interface EditContactProps {
    currentContactNumber?: string;
}

export function EditContact({ currentContactNumber }: EditContactProps) {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()

    const form = useForm<ContactNumberFormData>({
        resolver: zodResolver(contactNumberSchema),
        mode: "onChange", 
        defaultValues: {
            contactNumber: currentContactNumber || "",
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
            setValue("contactNumber", currentContactNumber || "")
            // Trigger validation after setting values
            trigger()
        }
    }, [currentContactNumber, open, setValue, trigger])

    const onSubmit = async (data: ContactNumberFormData) => {
        console.log("Form data being submitted:", data)

        startTransition(async () => {
            try { 
                const result = await contactNumberAction(data)
                console.log("result", result)
                
                if (result?.success) {
                    toast.success(result?.message || "Contact number updated successfully")
                    setOpen(false)
                } else {
                    toast.error(result?.message || "Failed to update contact number")
                }
            } catch (error) {
                toast.error("An unexpected error occurred")
                console.error("Error updating contact number:", error)
            }
        })
    }

    const handleOpenChange = (newOpen: boolean) => {
        if (!isPending) {
            setOpen(newOpen)
            if (newOpen) {
                // Reset form when opening dialog
                reset({
                    contactNumber: currentContactNumber || "",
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
                    <DialogTitle className="text-center text-grey-900 pb-3">Edit Contact Information</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid w-full gap-5">
                        <div className="grid gap-3">
                            <Label htmlFor="contactNumber">Contact Number</Label>
                            <Input
                                id="contactNumber"
                                placeholder="Enter Contact Number"
                                validationMode="number"
                                type="text"
                                {...register("contactNumber")}
                                disabled={isPending}
                                className={errors.contactNumber ? "border-red-500" : ""}
                            />
                            {errors.contactNumber && (
                                <p className="text-sm text-red-500">{errors.contactNumber.message}</p>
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