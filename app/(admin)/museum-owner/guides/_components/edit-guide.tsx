"use client"

import { useState } from "react"
import ToggleCheckbox from "@/components/feature/button/toggle-checkbox"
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
import Image from "next/image"
import { Edit } from "iconsax-reactjs"
import { GuideProps } from "@/types/guide"
import { toast } from "sonner"
import { updateGuide } from "@/action/guide/guide-action"
import { guideSchema, GuideZod } from "@/schema/guide-schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { TextValidation } from "@/components/feature/fallback/text-validation"

export const EditGuide: React.FC<{ data: GuideProps }> = ({ data }) => {
    const [isAvailable, setIsAvailable] = useState(data?.isAvailable || false)
    const [open, setOpen] = useState<boolean>(false);
    const [isSubmit, setIsSubmit] = useState<boolean>(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<GuideZod>({
        resolver: zodResolver(guideSchema),
        mode: "onChange"
    });

    const submitGuide = async (item: GuideZod) => {
        setIsSubmit(true);

        const finalData = { ...item, staticQrLink: "https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" };
        const response = await updateGuide({ guideId: data?.guideId || "", data: finalData });

        if (response?.status === "OK") {
            toast.success("Guide updated successfully!");
            setOpen(false);
        } else {
            toast.error(response?.errors?.message || "Failed to update guide.");
        }
        setIsSubmit(false);
    }

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);

        if (!newOpen) {
            // Reset form when dialog closes
            reset();
            setIsSubmit(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Edit
                    className="mx-auto flex w-fit cursor-pointer"
                    size={22}
                    color="var(--color-primary-700)"
                />
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-lg sm:max-h-screen overflow-auto bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="border-b border-grey-100 text-grey-900 pb-3">Edit Guide Information</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                    <Label>Name</Label>
                    <Input placeholder="Guide Name" {...register("guideName")} defaultValue={data?.guideName || ""} />
                    <TextValidation text={errors?.guideName?.message || ""} />
                </div>

                <div className="flex flex-col gap-2">
                    <Label>Contact Number</Label>
                    <Input placeholder="Contact Number" {...register("contactNumber")} validationMode="number" defaultValue={data?.contactNumber || ""} />
                    <TextValidation text={errors?.contactNumber?.message || ""} />
                </div>

                <div className="w-full h-16 flex items-center justify-between gap-3 border-b border-grey-100">
                    <Label htmlFor="status-mode">
                        Status ({isAvailable ? "Available" : "Unavailable"})
                    </Label>
                    <ToggleCheckbox
                        defaultChecked={data?.isAvailable || false}
                        {...register("isAvailable")}
                        onChange={() => setIsAvailable(isAvailable ? false : true)}
                    />
                </div>

                <div className={"w-full flex flex-col justify-center gap-2.5"}>
                    <Label>Guide QR Code</Label>
                    <Image src="/qr/guide-qr.png" className="object-cover mx-auto" width={150} height={153} alt="Guide QR Code" />
                    <a
                        href="/qr/guide-qr.png"
                        download="guide-qr.png"
                        className="text-s2 text-primary-700 text-center cursor-pointer hover:underline"
                    >
                        Download QR Code
                    </a>
                </div>
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        disabled={isSubmit}
                        onClick={handleSubmit(submitGuide)}
                        className="px-6"
                    >
                        {isSubmit ? "Save..." : "Save"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog >
    )
}
