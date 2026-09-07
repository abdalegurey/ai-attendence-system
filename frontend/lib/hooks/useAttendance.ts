// src/lib/hooks/useAttendance.ts

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { attendance } from "../services/attendance";
import { AttendanceRegister } from "../types/attendance";

// GET ALL
export const useGetAttendance = () => {
  return useQuery({
    queryKey: ["attendance"],
    queryFn:
      attendance.getAttendance,
  });
};

// CREATE / UPDATE
export const useSaveAttendance =
  () => {
    const queryClient =
      useQueryClient();

    return useMutation({
      mutationFn: (
        data: AttendanceRegister
      ) =>
        attendance.saveAttendance(
          data
        ),

      onSuccess: () => {
        queryClient.invalidateQueries(
          {
            queryKey: [
              "attendance",
            ],
          }
        );
      },
    });
  };

// DELETE
export const useDeleteAttendance =
  () => {
    const queryClient =
      useQueryClient();

    return useMutation({
      mutationFn: (
        id: string
      ) =>
        attendance.deleteAttendance(
          id
        ),

      onSuccess: () => {
        queryClient.invalidateQueries(
          {
            queryKey: [
              "attendance",
            ],
          }
        );
      },
    });
  };
