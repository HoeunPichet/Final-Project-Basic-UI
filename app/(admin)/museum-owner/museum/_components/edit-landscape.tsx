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
import { Edit } from "iconsax-reactjs"
import FileUpload from "@/components/ui/upload-file"
import { useCallback, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import { uploadFile } from "@/action/upload/file-action"
import { deleteFile } from "@/action/upload/file-action"
import { toast } from "sonner"
import { editLandscapeAction } from "@/action/landscape/update-landscape"

// Define the Zod schema for validation
const editLandscapeSchema = z.object({
    landscapeLink: z
        .array(z.instanceof(File))
        .min(1, "At least one image is required")
        .max(10, "Maximum 10 images allowed")
        .optional(),
})

// Define the form data type
type EditLandscapeZod = z.infer<typeof editLandscapeSchema>

type LandscapeImageProps = {
    landscapeLink: {
        images?: string[]
    }
}

export function EditLandscape({ landscapeLink }: LandscapeImageProps) {
    const [isSubmit, setIsSubmit] = useState<boolean>(false)
    const [open, setOpen] = useState<boolean>(false)
    const [defaultImages, setDefaultImages] = useState<{ url: string }[]>(
        landscapeLink?.images ? landscapeLink.images.map((url) => ({ url })) : []
    )

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        setError,
    } = useForm<EditLandscapeZod>({
        resolver: zodResolver(editLandscapeSchema),
        mode: "onChange",
    })

    const handleDefaultImagesChange = useCallback((remainingImages: { url: string }[]) => {
        setDefaultImages(remainingImages)
    }, [])

    const submitLandscape = async (data: EditLandscapeZod) => {
        // Check if there are no images (neither uploaded nor default)
        if (!data.landscapeLink && defaultImages.length === 0) {
            setError("landscapeLink", {
                type: "manual",
                message: "At least one image is required",
            })
            return
        }

        setIsSubmit(true)

        try {
            let uploadedImageUrls: string[] = []

            // Upload new images if any
            if (data.landscapeLink && data.landscapeLink.length > 0) {
                const uploadPromises = Array.from(data.landscapeLink).map((file) =>
                    uploadFile({ file, type: "IMAGE" })
                )
                const uploadResults = await Promise.all(uploadPromises)
                uploadedImageUrls = uploadResults
                    .map((result) => result?.payload?.fileUrl)
                    .filter((url): url is string => !!url)

                // Delete old images if new ones are uploaded
                if (uploadedImageUrls.length > 0 && landscapeLink?.images) {
                    const deletePromises = landscapeLink.images.map((url) => deleteFile(url))
                    await Promise.all(deletePromises)
                }
            }

            // Use default images if no new images are uploaded
            const finalImageUrls =
                uploadedImageUrls.length > 0
                    ? uploadedImageUrls
                    : defaultImages.map((img) => img.url)

            // Call server action to update landscape
            const response = await editLandscapeAction({
                landscapeLink: { images: finalImageUrls },
            })
            if (response?.status === "OK") {
                toast.success("Landscape images updated successfully!")
                setOpen(false)
            } else {
                toast.error(
                    response?.errors?.message ||
                    (response?.errors?.landscapeLink ? "WebP files are not accepted." : "Failed to update landscape images.")
                )
            }
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Failed to update landscape images."
            )
        } finally {
            setIsSubmit(false)
        }
    }

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen)

        if (!newOpen) {
            // Reset form when dialog closes
            reset()
            setIsSubmit(false)
        } else {
            // Reset form with current default images when dialog opens
            setDefaultImages(
                landscapeLink?.images ? landscapeLink.images.map((url) => ({ url })) : []
            )
            reset({
                landscapeLink: undefined,
            })
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button size={"sm"} className="px-3 font-normal">
                    <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent
                className="max-h-[90vh] overflow-auto sm:max-w-2xl bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900 pb-3">
                        Edit Landscape Images
                    </DialogTitle>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit(submitLandscape)}
                    encType="multipart/form-data"
                    className="grid gap-5 content-start"
                >
                    <div className="flex flex-col gap-2">
                        <Controller
                            name="landscapeLink"
                            control={control}
                            render={({ field: { onChange } }) => (
                                <FileUpload
                                    className="upload-landscape w-full"
                                    multiple={true}
                                    acceptedFileTypes="PNG, JPG, JPEG"
                                    maxFiles={10}
                                    title=" Upload Images"
                                    required
                                    defaultImages={defaultImages}
                                    onFileUpload={(files) => {
                                        onChange(files)
                                    }}
                                    onDefaultImagesChange={handleDefaultImagesChange}
                                />
                            )}
                        />
                        <TextValidation text={errors?.landscapeLink?.message || ""} />
                    </div>
                </form>
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        disabled={isSubmit}
                        onClick={handleSubmit(submitLandscape)}
                        className="px-6"
                    >
                        {isSubmit ? "Saving..." : "Save"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}