import { z } from "zod";

// Schema for creating a zone
export const addZoneSchema = z.object({
    name: z
        .string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(50, "Title must not exceed 50 characters")
        .trim(),
    categoryId: z.string({
        message: "Category is required",
    }),
    videoLink: z
        .string()
        .url("Invalid URL format")
        .optional()
        .or(z.literal("")),
    description: z
        .string()
        .min(1, "Description is required")
        .min(50, "Description must be at least 50 characters")
        .max(5000, "Description must not exceed 5000 characters")
        .trim(),
    pictureLink: z.array(
        z
            .any()
            .refine((file) => file instanceof File, "Must be a valid file")
            .refine(
                (file) => file.size <= 5000000,
                "File size must be less than 5MB"
            )
            .refine(
                (file) =>
                    [
                        "image/jpeg",
                        "image/jpg",
                        "image/png",
                        "image/webp",
                    ].includes(file.type),
                "Only JPEG, PNG, and WebP files are allowed"
            ),
        { message: "Image is required" }
    ),
    artifacts: z
        .array(
            z.object({
                title: z
                    .string()
                    .min(1, "Title is required")
                    .min(3, "Title must be at least 3 characters")
                    .max(250, "Title must not exceed 250 characters")
                    .trim(),
                description: z
                    .string()
                    .min(1, "Description is required")
                    .min(50, "Description must be at least 50 characters")
                    .max(5000, "Description must not exceed 5000 characters")
                    .trim(),
                thirdDModelLink: z
                    .instanceof(File, { message: "Artifact file is required" })
                    .refine(
                        (file) => file.size <= 100000000,
                        "File size must be less than 100MB"
                    )
                    .refine((file) => {
                        // Check file extension for 3D models
                        const fileName = file.name.toLowerCase();
                        return (
                            fileName.endsWith(".obj") ||
                            fileName.endsWith(".fbx") ||
                            fileName.endsWith(".gltf") ||
                            fileName.endsWith(".glb")
                        );
                    }, "Only OBJ, FBX, GLTF, and GLB files are allowed"),
            })
        )
        .min(1, "At least one artifact is required")
        .max(5, "Maximum 5 artifacts allowed"),
});

// Schema for editing/updating a zone
export const editZoneSchema = z.object({
    name: z
        .string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(50, "Title must not exceed 50 characters")
        .trim(),
    categoryId: z
        .string({
            message: "Category is required",
        })
        .min(1, "Category is required"),
    videoLink: z
        .string()
        .url("Invalid URL format")
        .optional()
        .or(z.literal("")),
    description: z
        .string()
        .min(1, "Description is required")
        .min(50, "Description must be at least 50 characters")
        .max(5000, "Description must not exceed 5000 characters")
        .trim(),
    pictureLink: z
        .array(
            z
                .any()
                .refine((file) => file instanceof File, "Must be a valid file")
                .refine(
                    (file) => file.size <= 5000000,
                    "File size must be less than 5MB"
                )
                .refine(
                    (file) =>
                        [
                            "image/jpeg",
                            "image/jpg",
                            "image/png",
                            "image/webp",
                        ].includes(file.type),
                    "Only JPEG, PNG, and WebP files are allowed"
                ),
            { message: "Image is required" }
        )
        .max(1, "Maximum 1 image allowed")
        .optional(),
});

export const addArtifactScheme = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(250, "Title must not exceed 250 characters")
        .trim(),
    description: z
        .string()
        .min(1, "Description is required")
        .min(50, "Description must be at least 50 characters")
        .max(5000, "Description must not exceed 5000 characters")
        .trim(),
    artifactFile: z
        .array(
            z
                .any()
                .refine((file) => file instanceof File, "Must be a valid file")
                .refine(
                    (file) => file.size <= 100000000,
                    "File size must be less than 100MB"
                )
                .refine((file) => {
                    // Check file extension instead of file.type for 3D models
                    const fileName = file.name.toLowerCase();
                    return (
                        fileName.endsWith(".obj") ||
                        fileName.endsWith(".fbx") ||
                        fileName.endsWith(".gltf") ||
                        fileName.endsWith(".glb")
                    );
                }, "Only OBJ, FBX, GLTF, and GLB files are allowed"),
            { message: "Artifact is required" }
        )
        .max(1, "Maximum 1 artifact allowed"),
});

export const editArtifactScheme = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(250, "Title must not exceed 250 characters")
        .trim(),
    description: z
        .string()
        .min(1, "Description is required")
        .min(50, "Description must be at least 50 characters")
        .max(5000, "Description must not exceed 5000 characters")
        .trim(),
    artifactFile: z
        .array(
            z
                .any()
                .refine((file) => file instanceof File, "Must be a valid file")
                .refine(
                    (file) => file.size <= 100000000,
                    "File size must be less than 100MB"
                )
                .refine((file) => {
                    // Check file extension instead of file.type for 3D models
                    const fileName = file.name.toLowerCase();
                    return (
                        fileName.endsWith(".obj") ||
                        fileName.endsWith(".fbx") ||
                        fileName.endsWith(".gltf") ||
                        fileName.endsWith(".glb")
                    );
                }, "Only OBJ, FBX, GLTF, and GLB files are allowed")
        )
        .max(1, "Maximum 1 artifact allowed")
        .optional(),
});

export type AddZoneZod = z.infer<typeof addZoneSchema>;
export type EditZoneZod = z.infer<typeof editZoneSchema>;
export type AddArtifactZod = z.infer<typeof addArtifactScheme>;
export type EditArtifactZod = z.infer<typeof editArtifactScheme>;
