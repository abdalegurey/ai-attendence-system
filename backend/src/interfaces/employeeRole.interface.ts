import { Document, Types } from "mongoose";

export interface IEmployeeRole extends Document {
  name: string;
  description?: string;
  // permissions: string[];
  userId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
