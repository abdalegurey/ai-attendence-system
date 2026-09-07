import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { employeRoleRegister } from "../types/employee.Roles";
import { employeRole } from "../services";

// CREATE ROLE
export const useCreateEmployeeRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: employeRoleRegister) =>
      employeRole.createEmployeeRole(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employeeRoles"],
      });
    },
  });
};

// GET ALL ROLES
export const useGetEmployeeRoles = () => {
  return useQuery({
    queryKey: ["employeeRoles"],
    queryFn: employeRole.getEmployeeRoles,
  });
};

// GET SINGLE ROLE
export const useGetSingleEmployeeRole = (id: string) => {
  return useQuery({
    queryKey: ["employeeRole", id],
    queryFn: () => employeRole.getSingleEmployeeRole(id),
    enabled: !!id,
  });
};

// UPDATE ROLE
export const useUpdateEmployeeRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: employeRoleRegister;
    }) => employeRole.updateEmployeeRole(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employeeRoles"],
      });
    },
  });
};

// DELETE ROLE
export const useDeleteEmployeeRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      employeRole.deleteEmployeeRole(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employeeRoles"],
      });
    },
  });
};
