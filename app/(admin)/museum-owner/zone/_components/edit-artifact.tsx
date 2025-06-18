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
import { Textarea } from "@/components/ui/textarea"
import { ArtifactProps } from "@/types/artifact"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import FileUploadArtifact from "@/components/ui/upload-artifact"
import { Controller, useForm } from "react-hook-form"
import { RequiredStar } from "@/components/feature/label/required-star"
import { toast } from "sonner"
import { deleteFile, uploadFile } from "@/action/upload/file-action"
import { useRouter } from "next/navigation"
import { useCallback, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { editArtifactScheme, EditArtifactZod } from "@/schema/zone-schema"
import { updateArtifact } from "@/action/zone/zone-action"

export const EditArtifacts: React.FC<{ artifact: ArtifactProps }> = ({ artifact }) => {
    const router = useRouter();
    const [open, setOpen] = useState<boolean>(false);
    const [isSubmit, setIsSubmit] = useState<boolean>(false);
    const [defaultImage, setDefaultImage] = useState<{ url: string }[]>(artifact?.thirdDModelLink ? [{ url: artifact?.thirdDModelLink }] : []);
    const uploadImage = artifact?.thirdDModelLink || "";

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control,
        setError
    } = useForm<EditArtifactZod>({
        resolver: zodResolver(editArtifactScheme),
        mode: "onChange"
    });

    const handleDefaultImagesChange = useCallback((remainingImages: { url: string }[]) => {
        setDefaultImage(remainingImages);
    }, []);

    const submitArtifact = async (data: EditArtifactZod) => {
        setIsSubmit(true);

        // Check if there are no artifact at all
        if (defaultImage.length === 0 && (!data.artifactFile || data.artifactFile.length === 0)) {
            setError("artifactFile", {
                type: "manual",
                message: "Artifact is required"
            });
            return;
        }

        const fileToUpload = Array.isArray(data.artifactFile) ? data.artifactFile[0] : data.artifactFile;
        const artifactLink = await uploadFile({ file: fileToUpload, type: "ARTIFACT3D" });

        const response = await updateArtifact(artifact?.artifactId || "", data, artifactLink?.payload?.fileUrl || uploadImage);

        if (response?.status === "OK") {
            if (artifactLink?.payload?.fileUrl) {
                await deleteFile(uploadImage || "");
            }

            toast.success("Artifact updated successfully!");
            router.refresh();
            setOpen(false);
        } else {
            toast.error(response?.errors?.message || "Failed to update artifact.");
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
            setDefaultImage(artifact?.thirdDModelLink ? [{ url: artifact?.thirdDModelLink }] : []);
            reset({
                title: artifact?.title || "",
                description: artifact?.description || "",
                artifactFile: undefined,
            });
        }
    };


    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild >
                <div className="flex w-full justify-end">
                    <Button size={'sm'} className="px-3 font-normal">
                        <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    </Button>
                </div>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-lg max-h-screen overflow-auto bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="border-b-1 border-b-grey-200 text-grey-900 pb-3">Edit Zone Artifact</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(submitArtifact)} className="grid gap-5">
                    <div className="flex flex-col gap-2">
                        <Label>Title <RequiredStar /></Label>
                        <Input {...register("title")} placeholder="Title" />
                        <TextValidation text={errors?.title?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Description <RequiredStar /></Label>
                        <Textarea {...register("description")} placeholder="Write description" className="border-1 border-grey-400" />
                        <TextValidation text={errors?.description?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Controller
                            name="artifactFile"
                            control={control}
                            render={({ field: { onChange } }) => (
                                <FileUploadArtifact
                                    title="Upload 3D Artifact"
                                    multiple={false}
                                    maxFiles={1}
                                    defaultFiles={defaultImage}
                                    required
                                    onFileUpload={(files) => {
                                        onChange(files);
                                    }}
                                    onDefaultFilesChange={handleDefaultImagesChange}
                                />
                            )}
                        />
                        <TextValidation text={errors?.artifactFile?.message || ""} />
                    </div>
                </form>
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        disabled={isSubmit}
                        onClick={handleSubmit(submitArtifact)}
                        className="px-6"
                    >
                        {isSubmit ? "Save..." : "Save"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
