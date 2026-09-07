

import { Document, Types } from "mongoose";

export interface IEmployeeRole extends Document {
  name: string;
  description?: string;
  // permissions: string[];
  userId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}


import mongoose, { Schema } from "mongoose";


const employeeRoleSchema = new Schema<IEmployeeRole>(
  {
    name: {
      type: String,
      required: true,
  
      trim: true,
    },

    description: {
      type: String,
    },

    // permissions: [
    //   {
    //     type: String,
    //   },
    // ],

    // userId: {
    //   type: Schema.Types.ObjectId,
    //   ref: "User",
    //   required: true,
    // },
    userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
}

  },
  { timestamps: true }
);

employeeRoleSchema.index(
  { name: 1, userId: 1 },
  { unique: true }
);


export const EmployeeRole= mongoose.model<IEmployeeRole>(
  "EmployeeRole",
  employeeRoleSchema
);
