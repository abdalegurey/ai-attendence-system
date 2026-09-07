// src/lib/services/attendance.ts

import { api } from "../api/client";
import {
  AttendanceRegister,
  AttendanceResponse,
} from "../types/attendance";

export const attendance = {
  // CREATE / UPDATE
  saveAttendance: async (
    data: AttendanceRegister
  ): Promise<AttendanceResponse> => {
    return await api.post(
      "/attendence/check-in",
      data
    );
  },

  // DELETE
  deleteAttendance: async (
    id: string
  ): Promise<AttendanceResponse> => {
    return await api.delete(
      `/attendence/${id}`
    );
  },

  // GET ALL
  getAttendance: async (): Promise<
    AttendanceResponse[]
  > => {
    return await api.get(
      "/attendence"
    );
  },
};


