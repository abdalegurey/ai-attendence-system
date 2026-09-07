// ===============================================
// EMPLOYEE REGISTER BACKEND (Node + Express + TS)
// ===============================================

// src/interfaces/employee.interface.ts

import { Document, Types } from "mongoose";

// src/models/employee.model.ts

import mongoose, { Schema } from "mongoose";

export interface IEmployee extends Document {
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  salary?: number;
  roleId: Types.ObjectId;
  userId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}




const employeeSchema = new Schema<IEmployee>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    address: String,

    salary: Number,

    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeRole",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const Employee= mongoose.model<IEmployee>(
  "Employee",
  employeeSchema
);
