import { z } from "zod";

// Schema for editing/updating a zone
export const editZoneSchema = z.object({
    name: z
        .string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(50, "Title must not exceed 50 characters")
        .trim(),
    categoryId: z.string().min(1, "Category is required"),
    videoLink: z
        .string()
        .url("Invalid URL format")
        .optional()
        .or(z.literal("")),
    description: z.string().optional(),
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
                )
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
                .refine(
                    (file) =>
                        [".obj", ".usdz", ".gltf", ".glb"].includes(file.type),
                    "Only OBJ, USDZ, GLTF, and GBL files are allowed"
                )
        )
        .max(1, "Maximum 1 artifact allowed")
        .optional(),
});

export type EditZoneZod = z.infer<typeof editZoneSchema>;
export type AddArtifactZod = z.infer<typeof addArtifactScheme>;
