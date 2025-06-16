import { z } from "zod";

// Schema for creating an event
export const createEventSchema = z
    .object({
        title: z
            .string()
            .min(1, "Title is required")
            .min(3, "Title must be at least 3 characters")
            .max(250, "Title must not exceed 250 characters")
            .trim(),
        subTitle: z
            .string()
            .min(1, "Subtitle is required")
            .min(3, "Subtitle must be at least 3 characters")
            .max(250, "Subtitle must not exceed 250 characters")
            .trim(),
        curator: z
            .string()
            .min(3, "Curator must be at least 3 characters")
            .max(250, "Curator must not exceed 250 characters")
            .trim()
            .optional(),
        startDate: z
            .string()
            .min(1, "Start date is required")
            .refine((dateString) => {
                const date = new Date(dateString);
                return !isNaN(date.getTime());
            }, "Please enter a valid date")
            .refine((dateString) => {
                const date = new Date(dateString);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date >= today;
            }, "Start date must be today or in the future"),
        endDate: z
            .string()
            .min(1, "End date is required")
            .refine((dateString) => {
                const date = new Date(dateString);
                return !isNaN(date.getTime());
            }, "Please enter a valid date")
            .refine((dateString) => {
                const date = new Date(dateString);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date >= today;
            }, "End date must be today or in the future"),
        content: z
            .string()
            .min(1, "Content is required")
            .min(100, "Content must be at least 100 characters")
            .max(5000, "Content must not exceed 5000 characters")
            .trim(),
        accessibilityNote: z
            .string()
            .min(100, "Accessibility note must be at least 100 characters")
            .max(5000, "Accessibility note must not exceed 5000 characters")
            .trim()
            .optional(),
        imageLinks: z
            .any()
            .refine((files) => {
                return files && Array.isArray(files) && files.length > 0;
            }, "At least one image is required")
            .refine((files) => {
                return files && Array.isArray(files) && files.length <= 10;
            }, "Maximum 10 images allowed")
            .refine((files) => {
                if (!files || !Array.isArray(files)) return false;
                return files.every((file) => file instanceof File);
            }, "All items must be valid files")
            .refine((files) => {
                if (!files || !Array.isArray(files)) return false;
                return files.every((file) => file.size <= 5000000);
            }, "Each file size must be less than 5MB")
            .refine((files) => {
                if (!files || !Array.isArray(files)) return false;
                return files.every((file) =>
                    [
                        "image/jpeg",
                        "image/jpg",
                        "image/png",
                        "image/webp",
                    ].includes(file.type)
                );
            }, "Only JPEG, PNG, and WebP files are allowed")
            .transform((files) => files as File[]), // Type assertion after validation
    })
    .refine(
        (data) => {
            // Cross-field validation: startDate should not be greater than endDate
            const startDate = new Date(data.startDate);
            const endDate = new Date(data.endDate);
            return startDate <= endDate;
        },
        {
            message: "Start date cannot be greater than end date",
            path: ["endDate"], // This will show the error on the endDate field
        }
    );

export type CreateEvent = z.infer<typeof createEventSchema>;
