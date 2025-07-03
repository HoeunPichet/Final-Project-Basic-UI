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
import { Plus } from "lucide-react"
import Image from "next/image"
import { RequiredStar } from "@/components/feature/label/required-star"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { guideSchema, GuideZod } from "@/schema/guide-schema"
import { toast } from "sonner"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import { addGuide } from "@/action/guide/guide-action"

export function AddGuide() {
    const [isAvailable, setIsAvailable] = useState(true)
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

    const submitGuide = async (data: GuideZod) => {
        setIsSubmit(true);

        const finalData = { ...data, staticQrLink: "https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" };
        const response = await addGuide({ data: finalData });
       console.log("response1" , response)
        if (response?.status === "OK") {
            toast.success("Guide added successfully!");
            setOpen(false);
        } else {
            toast.error(response?.errors?.message || "Failed to add guide.");
        }
        setIsSubmit(false);
    }

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);

        if (!newOpen) {
            // Reset form when dialog closes
            reset();
            setIsSubmit(false);
        } else {
            // Reset form with current payload values when dialog opens
            reset({
                guideName: "",
                contactNumber: "",
                isAvailable: true,
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button className="px-3 font-bold">
                    <Plus size={24} />
                    New Guide
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-lg sm:max-h-screen overflow-auto bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="border-b border-grey-100 text-grey-900 pb-3">Add Guide</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                    <Label>Name <RequiredStar /></Label>
                    <Input placeholder="Guide Name" {...register("guideName")} />
                    <TextValidation text={errors?.guideName?.message || ""} />
                </div>

                <div className="flex flex-col gap-2">
                    <Label>Contact Number <RequiredStar /></Label>
                    <Input placeholder="Contact Number" {...register("contactNumber")} validationMode="number" />
                    <TextValidation text={errors?.contactNumber?.message || ""} />
                </div>

                <div className="w-full h-16 flex items-center justify-between gap-3 border-b border-grey-100">
                    <Label htmlFor="status-mode">
                        Status ({isAvailable ? "Available" : "Unavailable"})
                    </Label>
                    <ToggleCheckbox
                        defaultChecked={true}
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
        </Dialog>
    )
}
