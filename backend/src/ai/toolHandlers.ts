
import { Attendance } from "../models/attendance.model";
import { Employee } from "../models/employee.register";

export const toolHandlers = {
  // =========================
  // EMPLOYEES
  // =========================
  get_employees: async () => {
    return await Employee.find().populate("roleId");
  },

  get_employee_by_id: async ({ employeeId }: any) => {
    return await Employee.findById(employeeId).populate("roleId");
  },

  // =========================
  // ATTENDANCE
  // =========================
  create_attendance: async (data: any) => {
    return await Attendance.create({
      employeeId: data.employeeId,
      checkIn: data.checkIn ? new Date(data.checkIn) : new Date(),
      checkOut: data.checkOut ? new Date(data.checkOut) : null,
      status: data.status || "PRESENT",
      date: new Date(),
    });
  },

  get_attendance: async () => {
    return await Attendance.find()
      .populate("employeeId")
      .sort({ createdAt: -1 });
  },

  update_attendance: async ({ id, ...data }: any) => {
    return await Attendance.findByIdAndUpdate(
      id,
      {
        ...data,
        checkIn: data.checkIn ? new Date(data.checkIn) : undefined,
        checkOut: data.checkOut ? new Date(data.checkOut) : undefined,
      },
      { new: true }
    );
  },
};
