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
    .string().trim()
    .min(1, "Contact number is required")
    .regex(/^\d+$/, "Contact number must contain only digits")
    .min(10, "Contact number must be at least 10 digits")
    .max(15, "Contact number must not exceed 15 digits")
});


export const editMuseumSchema = z.object({
  name: z
     .string().trim()
    .min(1, "Museum name is required")
    .min(2, "Museum name must be at least 2 characters")
    .max(100, "Museum name must be less than 100 characters"),
  
  categoryId: z
    .string().trim()
    .min(1, "Category is required"),
  
  description: z
    .string().trim()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description must be less than 5000 characters")
})

// WebBill365 Account Validation Schema
export const webillSchema = z.object({
  clientId: z.string().trim().min(1, "Client ID is required"),
  clientSecret: z.string().trim().min(1, "Client Secret is required"),
  accountName: z.string().trim().min(1, "Account Name is required"),
  parentAccountNo: z.string().trim().min(1, "Account No is required"),
});

export type EditMuseumFormData = z.infer<typeof editMuseumSchema>
export type EditTicketFormData = z.infer<typeof editTicketSchema>
export type ContactNumberFormData = z.infer<typeof contactNumberSchema>;
export type WebillFormData = z.infer<typeof webillSchema>;

