import { z } from "zod"

export const editTicketSchema = z.object({
  foreignPrice: z.coerce
    .number({
      required_error: "Foreigner price is required",
      invalid_type_error: "Foreigner price must be a number",
    })
    .min(0, "Foreigner price must be greater than or equal to 0")
    .max(999999, "Foreigner price is too large"),
  
  localPrice: z.coerce
    .number({
      required_error: "Local price is required", 
      invalid_type_error: "Local price must be a number",
    })
    .min(0, "Local price must be greater than or equal to 0")
    .max(999999, "Local price is too large"),
  
  totalSlot: z.coerce
    .number({
      required_error: "Total slot is required",
      invalid_type_error: "Total slot must be a number",
    })
    .int("Total slot must be a whole number")
    .min(1, "Total slot must be at least 1")
    .max(10000, "Total slot cannot exceed 10,000"),
})

// Contact Number Validation Schema
export const contactNumberSchema = z.object({
  contactNumber: z
    .string()
    .min(1, "Contact number is required")
    .regex(/^\d+$/, "Contact number must contain only digits")
    .min(10, "Contact number must be at least 10 digits")
    .max(15, "Contact number must not exceed 15 digits")
});


export type EditTicketFormData = z.infer<typeof editTicketSchema>
export type ContactNumberFormData = z.infer<typeof contactNumberSchema>;
