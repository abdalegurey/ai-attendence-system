import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { employeRegister } from "../types/employee";
import { employe } from "../services";

// CREATE EMPLOYEE
export const useCreateEmploye = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: employeRegister) =>
      employe.createEmployeeRole(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employee"],
      });
    },
  });
};

// GET ALL EMPLOYEES

export const useGetEmployees = () => {
  return useQuery({
    queryKey: ["employee"],
    queryFn: () => employe.getEmployees(), // 🔥 FIXED
  });
};


// GET SINGLE EMPLOYEE
export const useGetSingleEmployee = (
  id: string
) => {
  return useQuery({
    queryKey: ["employee", id],
    queryFn: () =>
      employe.getSingleEmployee(id),
    enabled: !!id,
  });
};

// UPDATE EMPLOYEE
export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: employeRegister;
    }) =>
      employe.updateEmployee(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employee"],
      });
    },
  });
};

// DELETE EMPLOYEE
export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      employe.deleteEmployee(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employee"],
      });
    },
  });
};
