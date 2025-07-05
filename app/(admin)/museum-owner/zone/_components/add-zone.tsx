"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FileUpload from "@/components/ui/upload-file";
import Link from "next/link";
import { useState } from "react";
import { FormAddArtifact } from "../_components/form-addartifact";
import { Plus } from "lucide-react";
import { SelectCategoryZone } from "../_components/select-category-zone";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { TextValidation } from "@/components/feature/fallback/text-validation";
import { RequiredStar } from "@/components/feature/label/required-star";
import { ZoneCategoryProps } from "@/types/zone";
import { zodResolver } from "@hookform/resolvers/zod";
import { addZoneSchema, AddZoneZod } from "@/schema/zone-schema";
import { toast } from "sonner";
import { redirect } from "next/navigation";
import { uploadArtifact, uploadFile } from "@/action/upload/file-action";
import { addZone } from "@/action/zone/zone-action";

export const AddZoneForm: React.FC<{ category: ZoneCategoryProps[] }> = ({ category }) => {
    const [isSubmit, setIsSubmit] = useState<boolean>(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<AddZoneZod>({
        resolver: zodResolver(addZoneSchema),
        mode: "onChange",
    });

    // Use useFieldArray for dynamic artifacts
    const { fields, append, remove } = useFieldArray({
        control,
        name: "artifacts"
    });

    const addArtifactForm = (): void => {
        append({
            title: "",
            description: "",
            thirdDModelLink: null as unknown as File
        });
    };

    const removeArtifactForm = (index: number): void => {
        remove(index);
    };

    const submitZone = async (data: AddZoneZod) => {
        setIsSubmit(true);

        // Upload zone image
        const fileToUpload = Array.isArray(data.pictureLink) ? data.pictureLink[0] : data.pictureLink;
        const imageLink = await uploadFile({ file: fileToUpload, type: "IMAGE" });

        // Upload all artifact 3D model files
        const artifactsWithUploadedFiles = await Promise.all(
            data.artifacts.map(async (artifact) => {
                const modelFileLink = await uploadArtifact({ file: artifact.thirdDModelLink })
                // const modelFileLink = await uploadFile({
                //     file: artifact.thirdDModelLink,
                //     type: "ARTIFACT3D"
                // });

                return {
                    title: artifact.title,
                    description: artifact.description,
                    thirdDModelLink: modelFileLink?.url || ""
                    // thirdDModelLink: modelFileLink?.payload?.fileUrl || ""
                };
            })
        );

        // Prepare final data for API
        const finalData = {
            ...data,
            artifacts: artifactsWithUploadedFiles
        };

        const response = await addZone(finalData, imageLink?.payload?.fileUrl || "");

        if (response?.status === "OK") {
            toast.success("Zone added successfully!");
            redirect("/museum-owner/zone");
        } else {
            toast.error(response?.errors?.message || "Failed to add zone.");
            setIsSubmit(false);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit(submitZone)}>
                <h2 className="text-s1 font-bold text-primary-700 pb-3 border-b-1 border-grey-100 mb-7">
                    Create Zone
                </h2>
                <h2 className="text-s1 text-grey-900 pb-6">
                    Zone Information
                </h2>
                <div className="grid grid-cols-2 gap-7 mb-1">
                    <div className="flex flex-col gap-2">
                        <Label>Title <RequiredStar /></Label>
                        <Input placeholder="Title" {...register("name")} />
                        <TextValidation text={errors?.name?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Category <RequiredStar /></Label>
                        <Controller
                            name="categoryId"
                            control={control}
                            render={({ field }) => (
                                <SelectCategoryZone
                                    items={category}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                />
                            )}
                        />
                        <TextValidation text={errors?.categoryId?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2">
                        <Label>Video Link</Label>
                        <Input placeholder="Video Link" {...register("videoLink")} />
                        <TextValidation text={errors?.videoLink?.message || ""} />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2">
                        <Label>Description <RequiredStar /></Label>
                        <Textarea placeholder="Write description" {...register("description")} />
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
                                    maxFiles={1}
                                    required
                                    onFileUpload={(files) => {
                                        onChange(files);
                                    }}
                                />
                            )}
                        />
                        <TextValidation text={errors?.pictureLink?.message || ""} />
                    </div>

                    {/* Render all artifact forms */}
                    <div className="col-span-2 space-y-5">
                        <h2 className="text-s1 text-grey-900">Artifact Information</h2>
                        <div className="space-y-5">
                            {fields.map((field, index) => (
                                <FormAddArtifact
                                    key={field.id}
                                    index={index}
                                    control={control}
                                    errors={errors}
                                    onDelete={() => removeArtifactForm(index)}
                                    canDelete={fields.length > 1}
                                />
                            ))}
                        </div>
                        <TextValidation text={errors?.artifacts?.message || ""} />
                        {/* Add Artifact Button */}
                        <div className="py-5">
                            <Button
                                type="button"
                                onClick={addArtifactForm}
                                size={"md"}
                                className='font-bold'
                            >
                                <Plus size={24} />
                                Add New Artifact
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Form Actions */}
                <div className="border-t-[2px] pt-5">
                    <div className="flex gap-5 justify-end">
                        <Link href="/museum-owner/zone">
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
