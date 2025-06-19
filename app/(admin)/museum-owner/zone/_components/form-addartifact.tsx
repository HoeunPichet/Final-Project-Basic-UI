"use client"

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowDown2, Trash } from "iconsax-reactjs";
import { Button } from "@/components/ui/button";
import FileUploadArtifact from "@/components/ui/upload-artifact";
import { Controller } from "react-hook-form";
import { TextValidation } from "@/components/feature/fallback/text-validation";
import { RequiredStar } from "@/components/feature/label/required-star";


interface FormAddArtifactProps {
    index: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    errors: any;
    onDelete: () => void;
    canDelete: boolean;
}

export const FormAddArtifact = ({ index, control, errors, onDelete, canDelete }: FormAddArtifactProps) => {
    const [isExpanded, setIsExpanded] = useState(true);

    const toggleExpanded = (): void => {
        setIsExpanded(prev => !prev);
    };

    return (
        <div className="border border-grey-200 rounded-lg bg-white">
            {/* Toggle Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-grey-200">
                <div
                    className="flex items-center justify-between cursor-pointer flex-1"
                    onClick={toggleExpanded}
                >
                    <h3 className="text-s2 font-medium">
                        Artifact No <span className="text-primary-700">{index + 1}</span>
                    </h3>
                    <ArrowDown2
                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-0' : 'rotate-180'
                            }`}
                        size={20}
                    />
                </div>
            </div>

            {/* Collapsible Content */}
            {isExpanded && (
                <div className="flex gap-3 p-5">
                    <div className="flex-1 space-y-5">
                        {/* Title Field */}
                        <div className="flex flex-col gap-2">
                            <Label>Title <RequiredStar /></Label>
                            <Controller
                                name={`artifacts.${index}.title`}
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        placeholder="Title"
                                    />
                                )}
                            />
                            <TextValidation text={errors?.artifacts?.[index]?.title?.message || ""} />
                        </div>

                        {/* Description Field */}
                        <div className="flex flex-col gap-2">
                            <Label>Description <RequiredStar /></Label>
                            <Controller
                                name={`artifacts.${index}.description`}
                                control={control}
                                render={({ field }) => (
                                    <Textarea
                                        {...field}
                                        placeholder="Write description"
                                    />
                                )}
                            />
                            <TextValidation text={errors?.artifacts?.[index]?.description?.message || ""} />
                        </div>

                        {/* 3D Model File Upload */}
                        <div className="flex flex-col gap-2">
                            <Controller
                                name={`artifacts.${index}.thirdDModelLink`}
                                control={control}
                                render={({ field: { onChange } }) => (
                                    <FileUploadArtifact
                                        title="Upload 3D Artifact"
                                        multiple={false}
                                        maxFiles={1}
                                        required
                                        onFileUpload={(files) => {
                                            onChange(files[0]); // Pass single file, not array
                                        }}
                                    />
                                )}
                            />
                            <TextValidation text={errors?.artifacts?.[index]?.thirdDModelLink?.message || ""} />
                        </div>
                    </div>

                    {/* Delete Button */}
                    {canDelete && (
                        <div className="flex-shrink-0">
                            <Button
                                type="button"
                                onClick={onDelete}
                                size="sm"
                                className="px-2"
                            >
                                <Trash size={18} />
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
