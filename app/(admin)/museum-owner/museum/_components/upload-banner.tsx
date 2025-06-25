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
import { Camera } from "iconsax-reactjs"
import FileUpload from "@/components/ui/upload-file"
import { useCallback, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import { uploadFile } from "@/action/upload/file-action"
import { deleteFile } from "@/action/upload/file-action"
import { toast } from "sonner"
import { editBannerAction } from "@/action/profile/update-museum-banner"

// Define the Zod schema for validation (simplified to check only file type)
const editBannerSchema = z.object({
    bannerLink: z.instanceof(File).optional(),
})

// Define the form data type
type EditBannerZod = z.infer<typeof editBannerSchema>

type BannerImageProps = {
    bannerLink: string
}

export function UploadBanner({ bannerLink }: BannerImageProps) {
    const [isSubmit, setIsSubmit] = useState<boolean>(false)
    const [open, setOpen] = useState<boolean>(false)
    const [defaultImage, setDefaultImage] = useState<{ url: string }[]>(
        bannerLink ? [{ url: bannerLink }] : []
    )

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        setError,
    } = useForm<EditBannerZod>({
        resolver: zodResolver(editBannerSchema),
        mode: "onChange",
    })

    const handleDefaultImagesChange = useCallback((remainingImages: { url: string }[]) => {
        setDefaultImage(remainingImages)
    }, [])

    const submitBanner = async (data: EditBannerZod) => {
        // Check if there is no image (neither uploaded nor default)
        if (!data.bannerLink && defaultImage.length === 0) {
            setError("bannerLink", {
                type: "manual",
                message: "A banner image is required",
            })
            return
        }

        setIsSubmit(true)

        try {
            let finalBannerUrl = bannerLink // Default to existing banner URL

            // Upload new image if provided
            if (data.bannerLink) {
                const uploadResult = await uploadFile({ file: data.bannerLink, type: "IMAGE" })
                finalBannerUrl = uploadResult?.payload?.fileUrl || bannerLink

                // Delete old banner image if a new one was uploaded
                if (finalBannerUrl !== bannerLink && bannerLink) {
                    await deleteFile(bannerLink)
                }
            }

            // Call server action to update banner
            const response = await editBannerAction({
                bannerLink: finalBannerUrl,
            })

            if (response?.status === "OK") {
                toast.success("Banner images updated successfully!")
                setOpen(false)
            } else {
                toast.error(
                    response?.errors?.message ||
                    (response?.errors?.landscapeLink ? "WebP files are not accepted." : "Failed to update landscape images.")
                )
            }
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Failed to update banner image."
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
            // Reset form with current default image when dialog opens
            setDefaultImage(bannerLink ? [{ url: bannerLink }] : [])
            reset({
                bannerLink: undefined,
            })
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Camera size={24} className="cursor-pointer" color="#FFFFFF"/>
            </DialogTrigger>
            <DialogContent
                className="max-h-[90vh] overflow-auto sm:max-w-2xl bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900 pb-3">
                        Edit Banner Image
                    </DialogTitle>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit(submitBanner)}
                    encType="multipart/form-data"
                    className="grid gap-5 content-start"
                >
                    <div className="flex flex-col gap-2">
                        <Controller
                            name="bannerLink"
                            control={control}
                            render={({ field: { onChange } }) => (
                                <FileUpload
                                    className="upload-banner w-full"
                                    acceptedFileTypes="PNG, JPG, JPEG"
                                    multiple={false}
                                    maxFiles={1}
                                    title="Upload Banner Image"
                                    defaultImages={defaultImage}
                                    required
                                    onFileUpload={(files) => {
                                        onChange(files[0]) // Pass single file since multiple={false}
                                    }}
                                    onDefaultImagesChange={handleDefaultImagesChange}
                                />
                            )}
                        />
                        <TextValidation text={errors?.bannerLink?.message || ""} />
                    </div>
                </form>
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        disabled={isSubmit}
                        onClick={handleSubmit(submitBanner)}
                        className="px-6"
                    >
                        {isSubmit ? "Saving..." : "Save"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}