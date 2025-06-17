"use client"

import { uploadFile } from "@/action/upload/file-action"
import { addArtifact } from "@/action/zone/zone-action"
import { TextValidation } from "@/components/feature/fallback/text-validation"
import { RequiredStar } from "@/components/feature/label/required-star"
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
import { Textarea } from "@/components/ui/textarea"
import FileUpload from "@/components/ui/upload-file"
import { addArtifactScheme, AddArtifactZod } from "@/schema/zone-schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

export const AddZoneArtifact: React.FC<{ zoneId: string }> = ({ zoneId }) => {
    const router = useRouter();
    const [open, setOpen] = useState<boolean>(false);
    const [isSubmit, setIsSubmit] = useState<boolean>(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control,
        setError
    } = useForm<AddArtifactZod>({
        resolver: zodResolver(addArtifactScheme),
        mode: "onChange"
    });

    const submitArtifact = async (data: AddArtifactZod) => {
        // Check if there are no artifact at all
        if (!data.artifactFile || data.artifactFile.length === 0) {
            setError("artifactFile", {
                type: "manual",
                message: "Artifact is required"
            });
            return;
        }
        setIsSubmit(true);

        const fileToUpload = Array.isArray(data.artifactFile) ? data.artifactFile[0] : data.artifactFile;
        const artifactLink = await uploadFile({ file: fileToUpload, type: "ARTIFACT3D" });

        const response = await addArtifact(zoneId, data, artifactLink?.payload?.fileUrl || "");

        if (response?.status === "CREATED") {
            toast.success("Artifact added successfully!");
            router.refresh();
            setOpen(false);
        } else {
            toast.error(response?.errors[0] || response?.errors?.message || "Failed to add artifact.");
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
                title: "",
                description: "",
                artifactFile: undefined,
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <div className="flex w-full justify-end">
                    <Button size={'md'} className="px-3 font-bold">
                        <Plus size={24} />
                        Add Artifact
                    </Button>
                </div>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-lg max-h-screen overflow-auto bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="border-b-1 border-b-grey-200 text-grey-900 pb-3">Add Zone Artifact</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(submitArtifact)} className="grid gap-5">
                    <div className="grid gap-3">
                        <Label>Title <RequiredStar /></Label>
                        <Input {...register("title")} placeholder="Title" />
                        <TextValidation text={errors?.title?.message || ""} />
                    </div>
                    <div className="grid gap-3">
                        <Label>Description <RequiredStar /></Label>
                        <Textarea {...register("description")} placeholder="Write description" className="border-1 border-grey-400" />
                        <TextValidation text={errors?.description?.message || ""} />
                    </div>
                    <div className="grid gap-3">
                        <Controller
                            name="artifactFile"
                            control={control}
                            render={({ field: { onChange } }) => (
                                <FileUpload
                                    title="Upload 3D Artifact"
                                    multiple={false}
                                    maxFiles={1}
                                    maxFileSizeBytes={100 * 1024 * 1024}
                                    acceptedFileTypes="OBJ, USDZ, GLTF, and GBL"
                                    allowedTypes={[".obj", ".usdz", ".gltf", ".glb"]}
                                    required
                                    onFileUpload={(files) => {
                                        onChange(files);
                                    }}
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
