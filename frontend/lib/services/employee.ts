import { api } from "../api/client";
import {
  employeRegister,
  employeResponse,
} from "../types/employee";

export const employe = {
  // CREATE EMPLOYEE
  createEmployeeRole: async (
    data: employeRegister
  ): Promise<employeResponse[]> => {
    return api.post<employeResponse[]>(
      "/employee",
      data
    );
  },

  // GET ALL EMPLOYEES
  getEmployees: async (): Promise<
    employeResponse[]
  > => {
    return api.get<employeResponse[]>(
      "/employee"
    );
  },

  // GET SINGLE EMPLOYEE
  getSingleEmployee: async (
    id: string
  ): Promise<employeResponse> => {
    return api.get<employeResponse>(
      `/employee/${id}`
    );
  },

  // UPDATE EMPLOYEE
  updateEmployee: async (
    id: string,
    data: employeRegister
  ): Promise<employeResponse> => {
    return api.put<employeResponse>(
      `/employee/${id}`,
      data
    );
  },

  // DELETE EMPLOYEE
  deleteEmployee: async (
    id: string
  ): Promise<employeResponse> => {
    return api.delete<employeResponse>(
      `/employee/${id}`
    );
  },
};
