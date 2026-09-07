import { z } from "zod";

export const employeeRoleValidateSchema = z.object({
  name: z
    .string()
    .min(2, "Role name must be at least 2 characters")
    .max(50, "Role name must not exceed 50 characters")
    .trim(),

  description: z
    .string()
    .max(255, "Description must not exceed 255 characters")
    .optional(),

  permissions: z
    .array(z.string().trim().min(1))
    .min(1, "At least one permission is required")
    .optional()
    .default([]),

  userId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId"),
});
