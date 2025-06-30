"use client"

import { useState } from "react"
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
import { ArchiveAdd, TickCircle, Verify } from "iconsax-reactjs"
import Image from "next/image"
import { GuideProps } from "@/types/guide"
import { formatPhoneNumber } from "@/utils/format"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { confirmTourGuide } from "@/action/tour/tour-action"
import { toast } from "sonner"
import { tourSchema, TourZod } from "@/schema/tour-schema"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import { RequiredStar } from "@/components/feature/label/required-star"

export const ConfirmTour: React.FC<{ tourId: string; guide: GuideProps[] }> = ({ tourId, guide }) => {
    const [selectedGuides, setSelectedGuides] = useState<string[]>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [isSubmit, setIsSubmit] = useState<boolean>(false);
    console.log("tourId" , tourId)
    console.log("guide" , guide)
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<TourZod>({
        resolver: zodResolver(tourSchema),
        mode: "onChange"
    });

    const submitTour = async (data: TourZod) => {
        setIsSubmit(true);

        const response = await confirmTourGuide(tourId, parseFloat(data.tourPrice), selectedGuides);
        console.log("response" ,response)
        if (response?.status === "OK") {
            toast.success("Tour was confirmed successfully!");
            setOpen(false);
        } else if (response?.message === "Failed to send qr booking payment: Booking date is over") {
            toast.error("Booking date is over");
        }
        else {
            toast.error(response?.errors?.message || "Failed to confirm tour.");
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
            setSelectedGuides([])
        }
    };

    const handleGuideSelection = (guideId: string) => {
        setSelectedGuides(prev => {
            if (prev.includes(guideId)) {
                return prev.filter(id => id !== guideId)
            } else {
                return [...prev, guideId]
            }
        })
    }

    const isGuideSelected = (guideId: string) => {
        return selectedGuides.includes(guideId)
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <button type="button" className="cursor-pointer flex w-fit">
                    <Verify size={24} className="[&>*]:stroke-primary-700" />
                </button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-[70rem] max-h-screen overflow-auto bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="flex pb-3 w-full justify-between items-center">
                        <p className="text-s1 text-grey-900">Tour Information</p>
                        <div className="flex items-center gap-2 w-fit rounded-full px-3 py-1.5 bg-light-blue">
                            <ArchiveAdd size={20} className="[&>*]:stroke-blue" />
                            <span className="text-p3 text-blue">Request</span>
                        </div>
                    </DialogTitle>
                </DialogHeader>
                <div className="grid w-full gap-5">
                    <div className="grid gap-3">
                        <Label>Tour Price <RequiredStar /></Label>
                        <Input
                            {...register("tourPrice")}
                            placeholder="Enter Tour Price"
                            validationMode="float"
                        />
                        <TextValidation text={errors?.tourPrice?.message || ""} />
                    </div>
                    <div className="grid gap-5">
                        <Label>Guides</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 max-h-[50vh] overflow-auto">
                            {guide && guide.map(item => (
                                <div
                                    key={item.guideId}
                                    onClick={() => handleGuideSelection(item?.guideId || "")}
                                    className={`
                                        shadow-600 p-5 pt-8 rounded-md relative flex flex-col justify-center items-center gap-2 cursor-pointer transition-all duration-200
                                        ${isGuideSelected(item?.guideId || "")
                                            ? 'bg-primary-50 border-2 border-primary-700 shadow-lg'
                                            : 'bg-grey-50 border-2 border-transparent hover:bg-primary-50 hover:shadow-md'
                                        }
                                    `}
                                >
                                    {/* Selection indicator */}
                                    {isGuideSelected(item?.guideId || "") && (
                                        <div className="absolute top-2 right-2 rounded-full flex items-center justify-center">
                                            <TickCircle size={28} className="fill-primary-700 [&>*]:stroke-white" />
                                        </div>
                                    )}

                                    <Image
                                        src={"/profile/default.jpg"}
                                        className="w-18 h-18 shrink-0 rounded-full"
                                        width={100}
                                        height={100}
                                        alt={item?.guideName || "N/A"}
                                    />
                                    <h6 className={`text-p2 ${isGuideSelected(item?.guideId || "") ? 'text-primary-700' : 'text-grey-900'}`}>
                                        {item?.guideName || "N/A"}
                                    </h6>
                                    <p className="text-p3 text-grey-800">{formatPhoneNumber(item.contactNumber || "") || "N/A"}</p>
                                    <span className={`
                                        px-6 py-1 rounded-full text-p4 transition-all duration-200
                                        ${isGuideSelected(item?.guideId || "")
                                            ? 'bg-primary-700 text-white'
                                            : 'bg-white text-primary-700'
                                        }
                                    `}>
                                        {isGuideSelected(item?.guideId || "") ? 'Selected' : 'Select'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <DialogFooter className="space-x-3 flex w-full justify-between sm:justify-between items-center mt-3">
                    <p className="text-p2 text-grey-900">
                        Selected Guides: <span className="text-primary-700">{selectedGuides.length}</span>
                    </p>
                    <div className="space-x-5">
                        <DialogClose asChild>
                            <DialogClose asChild>
                                <Button size={"md"} variant={"outline"}>Cancel</Button>
                            </DialogClose>
                        </DialogClose>
                        <Button
                            size={"md"}
                            disabled={isSubmit}
                            onClick={handleSubmit(submitTour)}
                        >
                            {isSubmit ? "Confirm..." : "Confirm"}
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
