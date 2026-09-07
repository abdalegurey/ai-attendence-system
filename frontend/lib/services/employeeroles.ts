import { api } from "../api/client";
import {
  employeRoleRegister,
  employeRoleResponse,
} from "../types/employee.Roles";

export const employeRole = {
  createEmployeeRole: async (
    data: employeRoleRegister
  ): Promise<employeRoleResponse[]> => {
    return api.post<employeRoleResponse[]>(
      "/employeeRoles",
      data
    );
  },

  // GET ALL ROLES
  getEmployeeRoles: async (): Promise<employeRoleResponse[]> => {
    return api.get<employeRoleResponse[]>(
      "/employeeRoles"
    );
  },

  // GET SINGLE ROLE
  getSingleEmployeeRole: async (
    id: string
  ): Promise<employeRoleResponse[]> => {
    return api.get<employeRoleResponse[]>(
      `/employeeRoles/${id}`
    );
  },

  // UPDATE ROLE
  updateEmployeeRole: async (
    id: string,
    data: employeRoleRegister
  ): Promise<employeRoleResponse[]> => {
    return api.put<employeRoleResponse[]>(
      `/employeeRoles/${id}`,
      data
    );
  },

  // DELETE ROLE
  deleteEmployeeRole: async (
    id: string
  ): Promise<employeRoleResponse> => {
    return api.delete<employeRoleResponse>(
      `/employeeRoles/${id}`
    );
  },
};
