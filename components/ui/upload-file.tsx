"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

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
}

export default function FileUpload({
    title = "Upload Image",
    acceptedFileTypes = "PNG, JPG, JPEG, and WEBP",
    onFileUpload,
    className = "",
    multiple = false,
    maxFiles = 5,
    maxFileSizeBytes = 5 * 1024 * 1024, // 5MB default
}: FileUploadProps) {
    const [files, setFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string>("");

    const validateFile = (file: File): string | null => {
        // Check file size
        if (file.size > maxFileSizeBytes) {
            return `File "${
                file.name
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

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        setError("");

        if (onFileUpload) {
            onFileUpload(updatedFiles);
        }
    };

    const handleRemoveAllFiles = () => {
        setFiles([]);
        setError("");
        const fileInput = document.getElementById(
            "dropzone-file"
        ) as HTMLInputElement;
        if (fileInput) fileInput.value = "";

        if (onFileUpload) {
            onFileUpload([]);
        }
    };

    return (
        <div className={className}>
            {/* Label */}
            <label className="block text-s2 font-medium text-gray-700 mb-3">
                {title} <span className="text-red-500"></span>
                {/* {multiple && (
                    <span className="text-gray-500 font-normal">
                        {" "}
                        (Max {maxFiles} files,{" "}
                        {formatFileSize(maxFileSizeBytes)} each)
                    </span>
                )} */}
            </label>

            {/* Upload Area */}
            <div className="mt-1">
                <label
                    htmlFor="dropzone-file"
                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-md cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadIcon className="w-8 h-8 text-gray-400 mb-4" />
                        <p className="mb-2 text-lg text-gray-600">
                            <span className="font-semibold">
                                Click to upload
                            </span>{" "}
                            or drag and drop
                        </p>
                        <p className="text-sm text-gray-500">
                            {acceptedFileTypes}
                        </p>
                        {multiple && (
                            <p className="text-xs text-gray-400 mt-1">
                                You can select multiple files
                            </p>
                        )}
                    </div>
                    <input
                        id="dropzone-file"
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
                <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}

            {/* File Preview */}
            {files.length > 0 && (
                <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-700">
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

                    {files.map((file, index) => (
                        <div
                            key={index}
                            className="p-3 bg-gray-50 rounded-md border border-gray-200"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-gray-900 truncate">
                                        {file.name}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {formatFileSize(file.size)}
                                    </p>
                                </div>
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
                    ))}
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

/*\

usage

<FileUpload 
    title="Event Gallery"
    multiple={true}
    maxFiles={10}
    maxFileSizeBytes={2 * 1024 * 1024} // 2MB per file
    onFileUpload={(files) => console.log('Selected files:', files)}
/>
*/
