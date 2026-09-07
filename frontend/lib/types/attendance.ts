// src/lib/types/attendance.ts

export interface AttendanceRegister {
  employeeId: string;
  date?: string;
  checkIn?: string;
  checkOut?: string;
  status?: "PRESENT" | "ABSENT" | "LATE";
}

export interface AttendanceResponse {
  _id: string;

  employeeId: {
    _id: string;
    fullName: string;
    email?: string;
  } | string;

  userId: string;

  date: string;

  checkIn?: string;
  checkOut?: string;

  status: "PRESENT" | "ABSENT" | "LATE";

  createdAt: string;
  updatedAt: string;
}
