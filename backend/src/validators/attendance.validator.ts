// src/validators/attendance.validator.ts

import { z } from "zod";

export const attendanceSchema = z.object({
  employeeId: z.string(),
  date: z.string().optional(),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  status: z.enum(["PRESENT", "ABSENT", "LATE"]).optional(),
});
