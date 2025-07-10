import { z } from "zod";

// Legacy login schema function (kept for backward compatibility)
export const createLoginSchema = (t: (key: string) => string) => {
  return z.object({
    email: z
      .string()
      .min(1, t("emailRequired"))
      .email(t("emailInvalid")),
    password: z
      .string()
      .min(1, t("passwordRequired"))
      .min(8, t("passwordMinLength"))
      .max(20, t("passwordMaxLength")),
  });
};


// Fallback login schema for backward compatibility
export const loginSchema = z.object({
  email: z
    .string().trim()
    .min(1, "Email is required")
    .email("Invalid email address"),
  password: z
    .string().trim()
    .min(8, "Password must have at least 8 characters")
    .max(20, "Password cannot exceed 20 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,20}$/,
      "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character, with no whitespace"
    ),
});


//new function
export const createRegisterSchema = (t: (key: string) => string) => {
  return z.object({
    fullName: z.string()
      .min(1, t("fullNameRequired"))
      .max(50, t("fullNameMaxLength")),
    email: z
      .string()
      .min(1, t("emailRequired"))
      .email(t("emailInvalid")),
    password: z
      .string()
      .min(1, t("passwordEmpty"))
      .min(8, t("passwordMinLength"))
      .max(20, t("passwordMaxLength"))
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,20}$/,
        t("passwordComplexity") || "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character, with no whitespace"
      ),
  });
};

// Regular user registration schema
export const registerSchema = z.object({
  fullName: z.string()
    .min(1, "Full name is required")
    .max(50, "Full name must be less than 50 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),
  password: z
    .string()
    .min(1, "Password cannot be empty")
    .min(8, "Password must have at least 8 characters")
    .max(20, "Password cannot exceed 20 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,20}$/,
      "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character, with no whitespace"
    ),
});


export const createRegistrationStep1Schema = (t: (key: string) => string) => {
  return z.object({
    museumName: z.string().trim()
      .min(1, t("museumNameRequired"))
      .min(2, t("museumNameMinLength"))
      .max(100, t("museumNameMaxLength")),
    email: z
      .string().trim()
      .min(1, t("emailRequired"))
      .email(t("emailInvalid")),
    password: z
      .string().trim()
      .min(1, t("passwordRequired"))
      .min(8, t("passwordMinLength"))
      .max(20, t("passwordMaxLength"))
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,20}$/,
        t("passwordComplexity")
      ),
  });
};


// Museum Owner Registration Schemas - Step by Step
export const museumRegistrationStep1Schema = z.object({
  museumName: z.string().trim()
    .min(1, "Museum name is required")
    .min(2, "Museum name must be at least 2 characters")
    .max(100, "Museum name cannot exceed 100 characters"),
  email: z
    .string().trim()
    .min(1, "Email is required")
    .email("Invalid email address"),
  password: z
    .string().trim()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password cannot exceed 20 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,20}$/, 
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
});

//new function registration step 2 schema

export const createMuseumRegistrationStep2Schema = (t: (key: string) => string) => {
  return z.object({
    museumImage: z
      .any()
      .optional()
      .refine((files) => {
        if (!files || files.length === 0) return true; // Optional field
        return files[0]?.size <= 5000000; // 5MB limit
      }, t("fileSizeError"))
      .refine((files) => {
        if (!files || files.length === 0) return true;
        return ['image/jpeg', 'image/png', 'image/svg+xml', 'image/gif'].includes(files[0]?.type);
      }, t("fileTypeError")),
    location: z.object({
      address: z.string().trim().min(1, t("locationRequired")),
      coords: z.object({
        lat: z.number(),
        lng: z.number(),
      }),
    }),
    description: z.string().trim()
      .min(1, t("descriptionRequired"))
      .min(10, t("descriptionMinLength"))
      .max(5000, t("descriptionMaxLength")),
  });
};

// Museum Registration Step 2 Schema
export const museumRegistrationStep2Schema = z.object({
  museumImage: z
    .any()
    .optional()
    .refine((files) => {
      if (!files || files.length === 0) return true; // Optional field
      return files[0]?.size <= 5000000; // 5MB limit
    }, "File size should be less than 5MB")
    .refine((files) => {
      if (!files || files.length === 0) return true;
      return ['image/jpeg', 'image/png', 'image/svg+xml', 'image/gif'].includes(files[0]?.type);
    }, "Only SVG, PNG, JPG or GIF files are allowed"),
  location: z.object({
    address: z.string().trim().min(1, "Location is required"),
    coords: z.object({
      lat: z.number(),
      lng: z.number(),
    }),
  }),
  description: z.string().trim()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description cannot exceed 5000 characters"),
});

// Complete museum registration schema (combining both steps)
export const completeMuseumRegistrationSchema = museumRegistrationStep1Schema.merge(   
  museumRegistrationStep2Schema
);

//new function
export const createforgotPasswordSchema = (t: (key: string) => string) => {
  return z.object({
    email: z
      .string().trim()
      .min(1, t("emailRequired"))
      .email(t("emailInvalid")),
  })
}
// Password reset schemas
export const forgotPasswordSchema = z.object({
  email: z
    .string().trim()
    .min(1, "Email is required")
    .email("Invalid email address"),
});


//new password schema
export const createNewPasswordSchema = (t: (key: string) => string) => {
  return z.object({
    password: z
      .string()
      .trim()
      .min(8, t("passwordMinLength"))
      .max(20, t("passwordMaxLength")),
    confirmPassword: z.string().trim(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t("passwordsDontMatch"),
    path: ["confirmPassword"],
  });
};


export const newPasswordSchema = z.object({
  password: z
    .string()
    .trim()
    .min(8, "Password must have at least 8 characters")
    .max(20, "Password cannot exceed 20 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,20}$/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: z.string().trim(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

  ;

// Export types for TypeScript
export type RegisterFormData = z.infer<typeof registerSchema>;
export type MuseumRegistrationStep1Data = z.infer<typeof museumRegistrationStep1Schema>;
export type MuseumRegistrationStep2Data = z.infer<typeof museumRegistrationStep2Schema>;
export type CompleteMuseumRegistrationData = z.infer<typeof completeMuseumRegistrationSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type NewPasswordFormData = z.infer<typeof newPasswordSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;

// Location type for the InputLocation component
export type LocationData = {
  address: string;
  coords: {
    lat: number;
    lng: number;
  };
};