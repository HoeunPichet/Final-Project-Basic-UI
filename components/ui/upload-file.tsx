/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useEffect, useId } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface FileUploadProps {
    title?: string;
    description?: string;
    acceptedFileTypes?: string;
    maxFileSize?: string;
    onFileUpload?: (files: File[]) => void;
    className?: string;
    multiple?: boolean;
    maxFiles?: number;
    maxFileSizeBytes?: number;
    required?: boolean;
    id?: string; // Optional custom ID
}

export default function FileUpload({
    title = "Upload Image",
    acceptedFileTypes = "PNG, JPG, JPEG, and WEBP",
    onFileUpload,
    className = "",
    multiple = false,
    maxFiles = 5,
    maxFileSizeBytes = 5 * 1024 * 1024, // 5MB default
    required = false,
    id: customId
}: FileUploadProps) {
    const generatedId = useId();
    const componentId = customId || generatedId;
    const inputId = `dropzone-file-${componentId}`;

    const [files, setFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string>("");
    const [previews, setPreviews] = useState<{ [key: string]: string }>({});

    const validateFile = (file: File): string | null => {
        // Check file size
        if (file.size > maxFileSizeBytes) {
            return `File "${file.name
                }" exceeds maximum size of ${formatFileSize(maxFileSizeBytes)}`;
        }

        // Check file type
        const allowedTypes = [
            "image/png",
            "image/jpg",
            "image/jpeg",
            "image/webp",
        ];
        if (!allowedTypes.includes(file.type)) {
            return `File "${file.name}" is not a supported image type`;
        }

        return null;
    };

    const createPreview = (file: File): Promise<string> => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.readAsDataURL(file);
        });
    };

    const generateFileKey = (file: File, componentId: string): string => {
        return `${componentId}-${file.name}-${file.size}-${file.lastModified}`;
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        setError("");

        if (!multiple && selectedFiles.length > 1) {
            setError("Only one file can be uploaded");
            return;
        }

        if (multiple && files.length + selectedFiles.length > maxFiles) {
            setError(`Maximum ${maxFiles} files allowed`);
            return;
        }

        // Validate each file
        for (const file of selectedFiles) {
            const validationError = validateFile(file);
            if (validationError) {
                setError(validationError);
                return;
            }
        }

        // Check for duplicate files
        const newFiles = selectedFiles.filter(
            (newFile) =>
                !files.some(
                    (existingFile) =>
                        existingFile.name === newFile.name &&
                        existingFile.size === newFile.size
                )
        );

        if (newFiles.length !== selectedFiles.length) {
            setError("Some files were already selected");
        }

        // Create previews for new files
        const newPreviews: { [key: string]: string } = {};
        for (const file of newFiles) {
            const fileKey = generateFileKey(file, componentId);
            const preview = await createPreview(file);
            newPreviews[fileKey] = preview;
        }

        setPreviews(prev => ({ ...prev, ...newPreviews }));

        if (multiple) {
            setFiles((prev) => [...prev, ...newFiles]);
        } else {
            setFiles(newFiles);
        }

        if (onFileUpload) {
            onFileUpload(multiple ? [...files, ...newFiles] : newFiles);
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    const handleRemoveFile = (index: number) => {
        const fileToRemove = files[index];
        const fileKey = generateFileKey(fileToRemove, componentId);

        // Remove preview
        setPreviews(prev => {
            const updated = { ...prev };
            delete updated[fileKey];
            return updated;
        });

        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        setError("");

        if (onFileUpload) {
            onFileUpload(updatedFiles);
        }
    };

    const handleRemoveAllFiles = () => {
        setFiles([]);
        setPreviews({});
        setError("");
        const fileInput = document.getElementById(inputId) as HTMLInputElement;
        if (fileInput) fileInput.value = "";

        if (onFileUpload) {
            onFileUpload([]);
        }
    };

    // Cleanup previews when component unmounts
    useEffect(() => {
        return () => {
            Object.values(previews).forEach(url => {
                if (url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                }
            });
        };
    }, [previews]);

    // Reset component state when required props change
    useEffect(() => {
        setFiles([]);
        setPreviews({});
        setError("");
        const fileInput = document.getElementById(inputId) as HTMLInputElement;
        if (fileInput) fileInput.value = "";
    }, [multiple, maxFiles, maxFileSizeBytes, inputId]);

    return (
        <div className={className}>
            {/* Label */}
            <label
                htmlFor={inputId}
                className="block text-s2 font-medium text-grey-900 mb-3"
            >
                {title} <span className="text-red-500">{required ? "*" : ""}</span>
            </label>

            {/* Upload Area */}
            <div className="mt-1">
                <label
                    htmlFor={inputId}
                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-grey-300 rounded-md cursor-pointer bg-white hover:bg-slate-light transition-colors"
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadIcon className="w-8 h-8 text-grey-400 mb-4" />
                        <p className="mb-2 text-lg text-grey-900">
                            <span className="font-semibold">
                                Click to upload
                            </span>{" "}
                            or drag and drop
                        </p>
                        <p className="text-sm text-grey-500">
                            {acceptedFileTypes}
                        </p>
                        {multiple && (
                            <p className="text-xs text-grey-400 mt-1">
                                You can select multiple files
                            </p>
                        )}
                    </div>
                    <input
                        id={inputId}
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        disabled={isUploading}
                        accept="image/*"
                        multiple={multiple}
                    />
                </label>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mt-2 p-3 bg-primary-50 border border-primary-100 rounded-md">
                    <p className="text-sm text-primary-700">{error}</p>
                </div>
            )}

            {/* File Preview */}
            {files.length > 0 && (
                <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-grey-700">
                            Selected Files ({files.length}
                            {multiple ? `/${maxFiles}` : ""})
                        </p>
                        {multiple && files.length > 1 && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleRemoveAllFiles}
                                disabled={isUploading}
                                className="text-red-700 border-red-700 hover:bg-red-700"
                            >
                                Remove All
                            </Button>
                        )}
                    </div>

                    <div className="max-h-[20rem] overflow-auto space-y-2">
                        {files.map((file, index) => {
                            const fileKey = generateFileKey(file, componentId);
                            const previewUrl = previews[fileKey];

                            return (
                                <div
                                    key={fileKey}
                                    className="p-3 bg-grey-50 rounded-md border border-grey-200"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            {/* Image Preview */}
                                            <div className="w-12 h-12 rounded-md overflow-hidden bg-grey-200 flex-shrink-0">
                                                {previewUrl ? (
                                                    <Image
                                                        src={previewUrl}
                                                        width={48}
                                                        height={48}
                                                        alt={file.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <UploadIcon className="w-6 h-6 text-grey-400" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* File Info */}
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-grey-900 truncate">
                                                    {file.name}
                                                </p>
                                                <p className="text-sm text-grey-500">
                                                    {formatFileSize(file.size)}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Remove Button */}
                                        <div className="ml-4">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleRemoveFile(index)}
                                                disabled={isUploading}
                                            >
                                                Remove
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

function UploadIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
    );
}

/*
Usage Examples:

// Basic single file upload
<FileUpload
    title="Profile Picture"
    onFileUpload={(files) => setProfileImage(files[0])}
/>

// Multiple files with custom settings
<FileUpload
    id="event-gallery"
    title="Event Gallery"
    multiple={true}
    maxFiles={10}
    maxFileSizeBytes={2 * 1024 * 1024}
    required={true}
    onFileUpload={(files) => setGalleryImages(files)}
/>

// Another instance on the same page
<FileUpload
    id="product-images"
    title="Product Images"
    multiple={true}
    maxFiles={5}
    onFileUpload={(files) => setProductImages(files)}
/>

// Document upload with different file types
<FileUpload
    id="documents"
    title="Upload Documents"
    acceptedFileTypes="PDF, DOC, DOCX"
    multiple={true}
    maxFiles={3}
    onFileUpload={(files) => setDocuments(files)}
/>
*/
