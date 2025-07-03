"use client"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import FileUpload from "@/components/ui/upload-file"
import { Edit } from "iconsax-reactjs"
import { Textarea } from "@/components/ui/textarea"
import { ZoneCategoryProps, ZoneProps } from "@/types/zone"
import { useCallback, useState } from "react"
import { EditZoneZod, editZoneSchema } from "@/schema/zone-schema"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import { SelectCategoryZone } from "./select-category-zone"
import { updateZoneInformation } from "@/action/zone/zone-action"
import { RequiredStar } from "@/components/feature/label/required-star"
import { deleteFile, uploadFile } from "@/action/upload/file-action"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export const EditZoneInformation: React.FC<{ zoneId: string, payload: ZoneProps | null, items: ZoneCategoryProps[] }> = ({ zoneId, payload, items }) => {
    const router = useRouter();
    const [isSubmit, setIsSubmit] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [defaultImage, setDefaultImage] = useState<{ url: string }[]>(payload?.pictureLink ? [{ url: payload.pictureLink }] : []);
    const uploadImage = payload?.pictureLink || "";
    
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control,
        setError
    } = useForm<EditZoneZod>({
        resolver: zodResolver(editZoneSchema),
        mode: "onChange"
    });


    const handleDefaultImagesChange = useCallback((remainingImages: { url: string }[]) => {
        setDefaultImage(remainingImages);
    }, []);

    const submitZone = async (data: EditZoneZod) => {
        // Check if there are no images at all
        if (defaultImage.length === 0 && (!data.pictureLink || data.pictureLink.length === 0)) {
            setError("pictureLink", {
                type: "manual",
                message: "Image is required"
            });
            return;
        }

        setIsSubmit(true);

        const fileToUpload = Array.isArray(data.pictureLink) ? data.pictureLink[0] : data.pictureLink;

        const imageLink = await uploadFile({ file: fileToUpload, type: "IMAGE" });

        const response = await updateZoneInformation(zoneId, data, imageLink?.payload?.fileUrl || uploadImage);

        if (response?.status === "OK") {
            if (imageLink?.payload?.fileUrl) {
                await deleteFile(uploadImage || "");
            }
            toast.success("Zone updated successfully!");
            router.refresh();
            setOpen(false);
        } else {
            toast.error(response?.errors?.message ||  response?.errors?.landscapeLink && "Not accpect for this .webp"||"Failed to update zone." );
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
            setDefaultImage(payload?.pictureLink ? [{ url: payload.pictureLink }] : []);
            // Reset form with current payload values when dialog opens
            reset({
                name: payload?.zoneName || "",
                videoLink: payload?.videoLink || "",
                description: payload?.description || "",
                categoryId: payload?.zoneCategoryId || "",
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger id="edit-zone-information" asChild >
                <Button size={'sm'} className="px-3 font-normal">
                    <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-2xl max-h-screen overflow-auto bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-grey-900 pb-3 border-b-1 border-grey-200">Edit Zone Information</DialogTitle>
                    <DialogDescription className="sr-only">
                        Edit zone information form
                    </DialogDescription>
                </DialogHeader >
                <form onSubmit={handleSubmit(submitZone)} encType="multipart/form-data" className="grid gap-5 grid-cols-2 content-start">
                    <div className="flex flex-col gap-2" >
                        <Label>Title <RequiredStar /></Label>
                        <Input placeholder="Title" {...register("name")} defaultValue={payload?.zoneName || ""} />
                        <TextValidation text={errors?.name?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Category <RequiredStar /></Label>
                        <Controller
                            name="categoryId"
                            control={control}
                            defaultValue={payload?.zoneCategoryId || ""}
                            render={({ field }) => (
                                <SelectCategoryZone
                                    items={items}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                />
                            )}
                        />
                        <TextValidation text={errors?.categoryId?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2">
                        <Label>Video Link</Label>
                        <Input placeholder="Video Link" {...register("videoLink")} defaultValue={payload?.videoLink || ""} />
                        <TextValidation text={errors?.videoLink?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2">
                        <Label>Description <RequiredStar /></Label>
                        <Textarea placeholder="Write description" {...register("description")} defaultValue={payload?.description || ""} />
                        <TextValidation text={errors?.description?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2 mb-3">
                        <Controller
                            name="pictureLink"
                            control={control}
                            render={({ field: { onChange } }) => (
                                <FileUpload
                                    title="Upload Image"
                                    multiple={false}
                                    defaultImages={defaultImage}
                                    maxFiles={1}
                                    required
                                    onFileUpload={(files) => {
                                        onChange(files);
                                    }}
                                    onDefaultImagesChange={handleDefaultImagesChange}
                                />
                            )}
                        />
                        <TextValidation text={errors?.pictureLink?.message || ""} />
                    </div>
                </form>
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        disabled={isSubmit}
                        onClick={handleSubmit(submitZone)}
                        className="px-6"
                    >
                        {isSubmit ? "Save..." : "Save"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
