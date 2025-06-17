"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FileUpload from "@/components/ui/upload-file";
import Link from "next/link";
import { useCallback, useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { RequiredStar } from "@/components/feature/label/required-star";
import { UpdateEventZod, updateEventSchema } from "@/schema/event-schema";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextValidation } from "@/components/feature/fallback/text-validation";
import { deleteFile, uploadFile } from "@/action/upload/file-action";
import { updateEvent } from "@/action/event/event-action";
import { toast } from "sonner";
import { redirect } from "next/navigation";
import { EventProps } from "@/types/events";

export const EditEventForm: React.FC<{ event: EventProps | null }> = ({ event }) => {
    const [isSubmit, setIsSubmit] = useState<boolean>(false);
    const images = event?.imageLinks?.images || [];
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [defaultImage, setDefaultImage] = useState<{ url: string }[]>(
        images.map((item) => ({ url: item }))
    );
    const [remainImage, setRemainImage] = useState<{ url: string }[]>(
        images.map((item) => ({ url: item }))
    );

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        setError
    } = useForm<UpdateEventZod>({
        resolver: zodResolver(updateEventSchema),
        mode: "onChange"
    });

    const handleDefaultImagesChange = useCallback((remainingImages: { url: string }[]) => {
        setRemainImage(remainingImages);
        console.log(defaultImage);
    }, [defaultImage]);

    const submitEvent = async (data: UpdateEventZod) => {
        if (new Date(data.startDate) > new Date(data.endDate)) {
            setError("endDate", {
                type: "manual",
                message: "End date must be equal or greater than start date"
            });
            return;
        }

        // Check if there are no images at all
        if (remainImage.length === 0 && (!data.imageLinks || data.imageLinks.length === 0)) {
            setError("imageLinks", {
                type: "manual",
                message: "At least one image is required"
            });
            return;
        }

        setIsSubmit(true);
        const uploadedFiles = await Promise.all(
            (data.imageLinks ?? []).map(async (file) => {
                return await uploadFile({ file: file, type: "IMAGE" });
            })
        );

        // Extract URLs from upload responses and convert to JSONB format
        const imageUrls = remainImage.map(item => {
            return item.url;
        })

        uploadedFiles.map(file => {
            if (file.payload?.fileUrl)
                imageUrls.push(file.payload?.fileUrl);
        });

        // Create JSONB object
        const imageLinksJsonb = {
            images: imageUrls
        };

        const response = await updateEvent({ eventId: event?.eventId, data, imageLinks: imageLinksJsonb });
        console.log("GGGGGGGGGGGGGGGG", response);

        if (response?.status === "OK") {
            await Promise.all(
                defaultImage.map(async (item) => {
                    remainImage.map(async (it) => {
                        if (it.url != item.url) {
                            return await deleteFile(item?.url);
                        }
                    })
                })
            );

            toast.success("Event updated successfully!");
            redirect("/museum-owner/events");
        } else {
            toast.error(response?.errors[0] || response?.errors?.message || "Failed to update event.");
        }

        setIsSubmit(false);
    }

    return (
        <>
            <form onSubmit={handleSubmit(submitEvent)} encType="multipart/form-data">
                <h2 className="text-s1 font-bold text-primary-700 border-b-[2px] pb-3 mb-7">
                    Update Event
                </h2>
                <div className="grid grid-cols-2 gap-7 mb-7">
                    <div className="flex flex-col gap-2">
                        <Label>Title <RequiredStar /></Label>
                        <Input {...register("title")} defaultValue={event?.title || ""} placeholder="Title" />
                        <TextValidation text={errors?.title?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Subtitle <RequiredStar /></Label>
                        <Input {...register("subTitle")} defaultValue={event?.subTitle || ""} placeholder="Subtitle" />
                        <TextValidation text={errors?.subTitle?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Start Date <RequiredStar /></Label>
                        <DatePicker {...register("startDate")} value={event?.startDate || ""} placeholder="Select Start Date" />
                        <TextValidation text={errors?.startDate?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>End Date <RequiredStar /></Label>
                        <DatePicker {...register("endDate")} value={event?.endDate || ""} placeholder="Select End Date" />
                        <TextValidation text={errors?.endDate?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2 col-span-full">
                        <Label>Curator</Label>
                        <Input {...register("curator")} defaultValue={event?.curator || ""} placeholder="Curator" />
                        <TextValidation text={errors?.curator?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Content <RequiredStar /></Label>
                        <Textarea
                            {...register("content")}
                            defaultValue={event?.content || ""}
                            placeholder="Write your Content"
                            className="h-28"
                        />
                        <TextValidation text={errors?.content?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Accessibility Note</Label>
                        <Textarea
                            {...register("accessibilityNote")}
                            defaultValue={event?.accessibilityNote || ""}
                            placeholder="Write your Accessibility Note"
                            className="h-28"
                        />
                        <TextValidation text={errors?.accessibilityNote?.message || ""} />
                    </div>
                </div>
                <div className="mb-7">
                    <Controller
                        name="imageLinks"
                        control={control}
                        render={({ field: { onChange } }) => (
                            <FileUpload
                                title="Upload Images"
                                multiple={true}
                                maxFiles={10}
                                defaultImages={defaultImage}
                                required
                                onFileUpload={(files) => {
                                    onChange(files);
                                }}
                                onDefaultImagesChange={handleDefaultImagesChange}
                            />
                        )}
                    />
                    <TextValidation text={errors?.imageLinks?.message || ""} />
                </div>
                <div className="border-t-[2px] pt-5">
                    <div className="flex gap-5 justify-end">
                        <Link href="/museum-owner/events">
                            <Button
                                size={"md"}
                                variant="outline"
                                className="border-primary-700 text-primary-700"
                            >
                                Cancel
                            </Button>
                        </Link>
                        <Button
                            size={"md"}
                            disabled={isSubmit}
                            type="submit"
                            className="px-6"
                        >
                            {isSubmit ? "Save..." : "Save"}
                        </Button>
                    </div>
                </div>
            </form>
        </>
    );
}
