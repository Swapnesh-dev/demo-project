import { z } from "zod";

export const authorSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

export const availabilitySchema = z
  .object({
    inStock: z.boolean(),
    stockCount: z.number().int().min(0, "Stock count must be non-negative"),
  })
  .superRefine((val, ctx) => {
    // If not in stock, force stockCount to be 0 (API expects a number)
    if (!val.inStock && val.stockCount > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Stock count must be 0 when not in stock",
        path: ["stockCount"],
      });
    }
  });

export const step1Schema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters"),
  author: authorSchema,
  isbn: z
    .string()
    .trim()
    .min(10, "ISBN must be at least 10 characters")
    .max(17, "ISBN must be less than 17 characters")
    .refine(
      (s) => /^[0-9\-Xx]+$/.test(s),
      "ISBN may contain digits, dashes or X"
    ),
  genres: z.array(z.string().min(1)).min(1, "At least one genre is required"),
});

export const step2Schema = z.object({
  publishedYear: z
    .number()
    .int()
    .min(1000, "Published year must be valid")
    .max(new Date().getFullYear(), "Published year cannot be in the future"),
  publisher: z.string().min(1, "Publisher is required"),
  price: z.number().min(0, "Price must be non-negative"),
  availability: availabilitySchema,
});

export const bookFormSchema = step1Schema.merge(step2Schema);

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type AddBookFormData = z.infer<typeof bookFormSchema>;
