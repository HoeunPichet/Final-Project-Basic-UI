import { z } from "zod";

export const guideSchema = z.object({
    guideName: z
        .string()
        .min(1, "Guide name is required")
        .min(3, "Guide name must be at least 3 characters")
        .max(50, "Guide name must not exceed 50 characters")
        .trim(),
    contactNumber: z
        .string()
        .min(1, "Contact number is required")
        .max(250, "Contact number must not exceed 50 characters")
        .trim(),
    isAvailable: z.boolean().optional(),
});

export type GuideZod = z.infer<typeof guideSchema>;
