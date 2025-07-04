/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useEffect, useId, useRef, forwardRef } from "react";
import { Button } from "@/components/ui/button";
import ViewArtifact from "@/components/feature/lib/view-artifact";

interface DefaultFile {
    url: string;
    name?: string;
    size?: string; // Display size like "2.5 MB"
}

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
    defaultFiles?: DefaultFile[]; // Array of default files with metadata
    name?: string; // For react-hook-form
    onChange?: (files: FileList | null) => void; // For react-hook-form
    onBlur?: () => void; // For react-hook-form
    value?: FileList | null; // For react-hook-form
    onDefaultFilesChange?: (remainingFiles: DefaultFile[]) => void; // New callback for default file changes
    showPreview?: boolean; // New prop to control preview visibility
}

const FileUploadArtifact = forwardRef<HTMLInputElement, FileUploadProps>(({
    title = "Upload 3D Model",
    acceptedFileTypes = "OBJ, FBX, GLTF, and GLB files",
    onFileUpload,
    className = "",
    multiple = false,
    maxFiles = 5,
    maxFileSizeBytes = 100 * 1024 * 1024, // 100MB default for 3D files
    required = false,
    id: customId,
    defaultFiles = [],
    name,
    onChange,
    onBlur,
    value,
    onDefaultFilesChange,
    showPreview = true
}, ref) => {
    const generatedId = useId();
    const componentId = customId || generatedId;
    const inputId = `dropzone-file-${componentId}`;

    const [files, setFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string>("");
    const [defaultFilesState, setDefaultFilesState] = useState<{ [key: string]: DefaultFile }>({});
    const [isDragOver, setIsDragOver] = useState(false);
    const [previewUrls, setPreviewUrls] = useState<{ [key: string]: string }>({});
    const dragCounterRef = useRef(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Combine refs for react-hook-form compatibility
    const inputRef = ref || fileInputRef;

    // Create object URLs for preview
    const createPreviewUrl = (file: File): string => {
        return URL.createObjectURL(file);
    };

    // Clean up object URLs to prevent memory leaks
    const cleanupPreviewUrls = () => {
        Object.values(previewUrls).forEach(url => {
            URL.revokeObjectURL(url);
        });
        setPreviewUrls({});
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            cleanupPreviewUrls();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const validateFile = (file: File): string | null => {
        // Check file size
        if (file.size > maxFileSizeBytes) {
            return `File "${file.name
                }" exceeds maximum size of ${formatFileSize(maxFileSizeBytes)}`;
        }

        // Check file type for 3D models
        const allowedExtensions = ['.obj', '.fbx', '.gltf', '.glb'];
        const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));

        if (!allowedExtensions.includes(fileExtension)) {
            return `File "${file.name}" is not a supported 3D model type. Please use ${acceptedFileTypes}.`;
        }

        return null;
    };

    const generateFileKey = (file: File, componentId: string): string => {
        return `${componentId}-${file.name}-${file.size}-${file.lastModified}`;
    };

    // Helper function to create FileList from File array
    const createFileList = (filesArray: File[]): FileList => {
        const dt = new DataTransfer();
        filesArray.forEach(file => dt.items.add(file));
        return dt.files;
    };

    // Initialize default files on component mount
    useEffect(() => {
        if (defaultFiles.length > 0) {
            const defaultFilesObj: { [key: string]: DefaultFile } = {};
            defaultFiles.forEach((defaultFile, index) => {
                const key = `default-${index}`;
                defaultFilesObj[key] = defaultFile;
            });
            setDefaultFilesState(defaultFilesObj);
        }
    }, [defaultFiles]);

    const handleRemoveDefaultFile = (key: string) => {
        setDefaultFilesState(prev => {
            const updated = { ...prev };
            delete updated[key];
            // Convert back to array format
            const remainingFiles = Object.values(updated);
            // Defer the callback to next tick to avoid render-phase mutation
            setTimeout(() => {
                if (onDefaultFilesChange) {
                    onDefaultFilesChange(remainingFiles);
                }
            }, 0);
            return updated;
        });
    };

    // Get total count including default files
    const getTotalCount = () => {
        return files.length + Object.keys(defaultFilesState).length;
    };

    // Get available slots for new uploads
    const getAvailableSlots = () => {
        return maxFiles - getTotalCount();
    };

    const clearFileInput = () => {
        const fileInput = typeof inputRef === 'function' ? null : inputRef?.current;
        if (fileInput) {
            fileInput.value = "";
        }
    };

    const processFiles = async (selectedFiles: File[]) => {
        setError("");

        if (!multiple && selectedFiles.length > 1) {
            setError("Only one file can be uploaded");
            return;
        }

        if (multiple && getTotalCount() + selectedFiles.length > maxFiles) {
            setError(`Maximum ${maxFiles} files allowed (currently have ${getTotalCount()})`);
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

        // For single file mode, replace existing files
        // For multiple file mode, check for duplicates only among current files
        let newFiles = selectedFiles;

        if (multiple) {
            // Check for duplicate files only among currently selected files
            newFiles = selectedFiles.filter(
                (newFile) =>
                    !files.some(
                        (existingFile) =>
                            existingFile.name === newFile.name &&
                            existingFile.size === newFile.size &&
                            existingFile.lastModified === newFile.lastModified
                    )
            );

            if (newFiles.length !== selectedFiles.length) {
                setError("Some files were already selected");
            }
        }

        let finalFiles: File[];

        // For single file mode, replace existing files AND clear default files
        if (!multiple) {
            // Clean up existing preview URLs
            cleanupPreviewUrls();

            setFiles(newFiles);
            finalFiles = newFiles;

            // Create preview URLs for new files
            const newPreviewUrls: { [key: string]: string } = {};
            newFiles.forEach((file, index) => {
                const key = `file-${index}`;
                newPreviewUrls[key] = createPreviewUrl(file);
            });
            setPreviewUrls(newPreviewUrls);

            // Clear default files when new file is selected in single file mode
            setDefaultFilesState({});
            setTimeout(() => {
                if (onDefaultFilesChange) {
                    onDefaultFilesChange([]);
                }
            }, 0);
        } else {
            // For multiple files, add to existing
            setFiles((prev) => {
                const updated = [...prev, ...newFiles];
                return updated;
            });
            finalFiles = [...files, ...newFiles];

            // Create preview URLs for new files
            const newPreviewUrls: { [key: string]: string } = { ...previewUrls };
            newFiles.forEach((file, index) => {
                const key = `file-${files.length + index}`;
                newPreviewUrls[key] = createPreviewUrl(file);
            });
            setPreviewUrls(newPreviewUrls);
        }

        // Call react-hook-form onChange if provided
        if (onChange) {
            const fileList = createFileList(finalFiles);
            onChange(fileList);
        }

        // Call optional onFileUpload callback
        if (onFileUpload) {
            onFileUpload(finalFiles);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        await processFiles(selectedFiles);
        // Don't clear the input here as it interferes with react-hook-form
    };

    // Drag and Drop handlers
    const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounterRef.current++;
        if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
            setIsDragOver(true);
        }
    };

    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounterRef.current--;
        if (dragCounterRef.current === 0) {
            setIsDragOver(false);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = async (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
        dragCounterRef.current = 0;

        if (isUploading) return;

        const droppedFiles = Array.from(e.dataTransfer.files);
        // Filter for 3D model files only
        const allowedExtensions = ['.obj', '.fbx', '.gltf', '.glb'];
        const modelFiles = droppedFiles.filter(file => {
            const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
            return allowedExtensions.includes(fileExtension);
        });

        if (modelFiles.length > 0) {
            await processFiles(modelFiles);
        } else if (droppedFiles.length > 0) {
            setError("Please drop only 3D model files (OBJ, FBX, GLTF, GLB)");
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    const getFileIcon = (fileName: string): string => {
        const extension = fileName.toLowerCase().substring(fileName.lastIndexOf('.'));
        switch (extension) {
            case '.obj':
                return '📄'; // Box emoji for OBJ files
            case '.fbx':
                return '📄'; // Building construction for FBX
            case '.gltf':
                return '📄'; // Direct hit for GLTF
            case '.glb':
                return '📄'; // Gem for GLB (binary)
            default:
                return '📄'; // Default document
        }
    };

    const handleRemoveFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        setError("");

        // Clean up preview URL for removed file
        const key = `file-${index}`;
        if (previewUrls[key]) {
            URL.revokeObjectURL(previewUrls[key]);
            const updatedPreviewUrls = { ...previewUrls };
            delete updatedPreviewUrls[key];
            setPreviewUrls(updatedPreviewUrls);
        }

        // Update react-hook-form
        if (onChange) {
            const fileList = createFileList(updatedFiles);
            onChange(fileList);
        }

        if (onFileUpload) {
            onFileUpload(updatedFiles);
        }
    };

    const handleRemoveAllFiles = () => {
        setFiles([]);
        setError("");

        // Clean up all preview URLs
        cleanupPreviewUrls();

        // Clear default files
        setDefaultFilesState({});

        // Use setTimeout to defer the callback to avoid updating parent during render
        setTimeout(() => {
            if (onDefaultFilesChange) {
                onDefaultFilesChange([]);
            }
        }, 0);

        // Update react-hook-form
        if (onChange) {
            onChange(null);
        }

        if (onFileUpload) {
            onFileUpload([]);
        }
    };

    // Reset component state when required props change
    useEffect(() => {
        setFiles([]);
        setError("");
        cleanupPreviewUrls();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [multiple, maxFiles, maxFileSizeBytes, inputId]);

    // Get the first file for preview (for single file mode)
    const getFirstFileForPreview = () => {
        if (files.length > 0) {
            return files[0];
        }
        // If no uploaded files, check default files
        const defaultFilesArray = Object.values(defaultFilesState);
        if (defaultFilesArray.length > 0) {
            return defaultFilesArray[0];
        }
        return null;
    };

    const firstFileForPreview = getFirstFileForPreview();

    return (
        <div className={className}>
            {/* Label */}
            <label
                className="block text-s2 font-medium text-grey-900 mb-3"
            >
                {title} <span className="text-red-500">{required ? "*" : ""}</span>
            </label>

            {/* Upload Area */}
            <div className="mt-1">
                <label
                    htmlFor={inputId}
                    className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-md cursor-pointer bg-white transition-all duration-200 ${isDragOver
                        ? 'border-primary-700 bg-primary-50'
                        : 'border-grey-300 hover:bg-slate-light hover:border-grey-400'
                        } ${isUploading ? 'pointer-events-none opacity-50' : ''}`}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadIcon className={`w-8 h-8 mb-4 transition-colors ${isDragOver ? 'text-primary-700' : 'text-grey-400'
                            }`} />
                        <p className={`mb-2 text-lg transition-colors ${isDragOver ? 'text-primary-700' : 'text-grey-900'
                            }`}>
                            <span className="font-semibold">
                                {isDragOver ? 'Drop 3D models here' : 'Click to upload'}
                            </span>{" "}
                            {!isDragOver && 'or drag and drop'}
                        </p>
                        <p className={`text-sm transition-colors ${isDragOver ? 'text-primary-700' : 'text-grey-500'
                            }`}>
                            {acceptedFileTypes}
                        </p>
                        {multiple && !isDragOver && (
                            <p className="text-xs text-grey-400 mt-1">
                                You can select multiple files ({getAvailableSlots()} slots available)
                            </p>
                        )}
                    </div>
                    <input
                        ref={inputRef}
                        id={inputId}
                        name={name}
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        onBlur={onBlur}
                        disabled={isUploading}
                        accept=".obj,.usdz,.gltf,.glb"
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

            {/* 3D Preview Section */}
            {showPreview && firstFileForPreview && (
                <div className="mt-4">
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-grey-700">3D Preview</h4>
                        <p className="text-xs text-grey-500">
                            {firstFileForPreview.name || "Current Model"}
                        </p>
                    </div>
                    <div className="w-full h-64 rounded-md border border-grey-200 overflow-hidden bg-grey-50">
                        {firstFileForPreview instanceof File ? (
                            // For uploaded files, use object URL
                            <ViewArtifact
                                src={previewUrls[`file-0`] || ''}
                                modelId={`preview-${componentId}`}
                                minDistance={30}
                                maxDistance={35}
                                isMove={true}
                                isZoom={true}
                            />
                        ) : (
                            // For default files, use URL property
                            <ViewArtifact
                                src={firstFileForPreview.url || ''}
                                modelId={`preview-${componentId}`}
                                minDistance={30}
                                maxDistance={35}
                                isMove={true}
                                isZoom={true}
                            />
                        )}
                    </div>
                </div>
            )}

            {/* File List */}
            {(files.length > 0 || Object.keys(defaultFilesState).length > 0) && (
                <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-grey-700">
                            Files ({getTotalCount()}{multiple ? `/${maxFiles}` : ""})
                        </p>
                        {getTotalCount() > 1 && (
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
                        {/* Show default files first */}
                        {Object.entries(defaultFilesState).map(([key, defaultFile]) => (
                            <div
                                key={key}
                                className="p-3 bg-grey-50 rounded-md border border-grey-200"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        {/* File Icon */}
                                        <div className="w-12 h-12 rounded-md bg-grey-100 flex-shrink-0 flex items-center justify-center text-2xl">
                                            {getFileIcon(defaultFile.name || '')}
                                        </div>

                                        {/* File Info */}
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-grey-900 line-clamp-1">
                                                {defaultFile.name || "Current 3D Model"}
                                            </p>
                                            {defaultFile.size && (
                                                <p className="text-sm text-grey-500">
                                                    {defaultFile.size} • Existing
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Remove Button */}
                                    <div className="ml-4">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleRemoveDefaultFile(key)}
                                            disabled={isUploading}
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Show uploaded files */}
                        {files.map((file, index) => {
                            return (
                                <div
                                    key={`${file.name}-${index}`}
                                    className="p-3 bg-grey-50 rounded-md border border-grey-200"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            {/* File Icon */}
                                            <div className="w-12 h-12 rounded-md bg-grey-100 flex-shrink-0 flex items-center justify-center text-2xl">
                                                {getFileIcon(file.name)}
                                            </div>

                                            {/* File Info */}
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-grey-900 line-clamp-1">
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
});

FileUploadArtifact.displayName = "FileUpload";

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

export default FileUploadArtifact;
