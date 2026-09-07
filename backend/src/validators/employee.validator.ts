// src/validators/employee.validator.ts

import { z } from "zod";

export const employeeSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(6),
  address: z.string().optional(),
  salary: z.number().optional(),
  roleId: z.string(),
});
