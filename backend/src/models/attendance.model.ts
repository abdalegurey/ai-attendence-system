// src/interfaces/attendance.interface.ts

import { Document, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
export type AttendanceStatus =
  | "PRESENT"
  | "ABSENT"
  | "LATE"
  | "HOLIDAY";


export interface IAttendance extends Document {
  employeeId: Types.ObjectId;
  userId: Types.ObjectId;

  date: Date;

  checkIn?: Date;
  checkOut?: Date;

  status:AttendanceStatus;

  createdAt: Date;
  updatedAt: Date;
}


// src/models/attendance.model.ts


const attendanceSchema = new Schema<IAttendance>(
  {
    employeeId: {
      type:mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    checkIn: Date,
    checkOut: Date,

    status: {
      type: String,
      enum: ["PRESENT", "ABSENT", "LATE","HOLIDAY"],
      default: "PRESENT",
    },
  },
  { timestamps: true }
);

export  const  Attendance= mongoose.model<IAttendance>(
  "Attendance",
  attendanceSchema
);

