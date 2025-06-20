import { z } from "zod";

export const tourSchema = z.object({
    tourPrice: z
        .string()
        .min(1, "Tour price is required")
        .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price")
        .refine(
            (val) => parseFloat(val) > 0,
            "Tour price must be greater than zero"
        ),
});

export type TourZod = z.infer<typeof tourSchema>;
