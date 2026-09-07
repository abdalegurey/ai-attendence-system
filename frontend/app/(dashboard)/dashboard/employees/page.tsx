"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  useCreateEmploye,
  useDeleteEmployee,
  useGetEmployees,
  useUpdateEmployee,
} from "@/lib/hooks/useEmployee";

import { useGetEmployeeRoles } from "@/lib/hooks/useEmployee.Role";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Pencil, Trash2, Plus } from "lucide-react";
import { useUser } from "@/lib/context";

const Page = () => {
  const { user } = useUser();

  const { data: employeesData = [], isLoading } = useGetEmployees();
  const { data: roleData = [], isLoading: roleLoading } =
    useGetEmployeeRoles();

  const createMutation = useCreateEmploye();
  const updateMutation = useUpdateEmployee();
  const deleteMutation = useDeleteEmployee();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState("");

  const { register, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      salary: "",
      roleId: "",
      userId: user?._id,
    },
  });

  const selectedRole = watch("roleId");

  const onSubmit = async (formData: any) => {
    if (!formData.fullName || !formData.email) {
      return toast.error("Full name and email are required");
    }

    const payload = {
      ...formData,
      salary: Number(formData.salary),
    };

    try {
      if (editId) {
        await updateMutation.mutateAsync({
          id: editId,
          data: payload,
        });

        toast.success("Employee updated");
      } else {
        await createMutation.mutateAsync(payload);

        toast.success("Employee created");
      }

      closeDialog();
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      toast.error(message.replace(/<[^>]*>/g, ""));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Employee deleted");
    } catch (error: any) {
      toast.error(error?.message || "Delete failed");
    }
  };

  const handleEdit = (employee: any) => {
    setEditId(employee._id);

    reset({
      fullName: employee.fullName,
      email: employee.email,
      phone: employee.phone,
      address: employee.address,
      salary: employee.salary,
      roleId: employee.roleId?._id || employee.roleId,
    });

    setOpen(true);
  };

  const closeDialog = () => {
    reset({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      salary: "",
      roleId: "",
    });

    setEditId("");
    setOpen(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold">Employees</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={closeDialog} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Employee
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editId ? "Edit Employee" : "Create Employee"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

              <Input placeholder="Full Name" {...register("fullName")} />
              <Input placeholder="Email" {...register("email")} />
              <Input placeholder="Phone" {...register("phone")} />
              <Input placeholder="Address" {...register("address")} />
              <Input placeholder="Salary" type="number" {...register("salary")} />

              <Select
                value={selectedRole}
                onValueChange={(value) => setValue("roleId", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>

                <SelectContent>
                  {roleLoading ? (
                    <SelectItem value="loading">Loading...</SelectItem>
                  ) : (
                    roleData.map((role: any) => (
                      <SelectItem key={role._id} value={role._id}>
                        {role.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>

              <Button
                type="submit"
                className="w-full"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {editId ? "Update Employee" : "Create Employee"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* ================= MOBILE + IPAD CARDS ================= */}
      <div className="grid gap-4 lg:hidden">
        {isLoading ? (
          <p className="text-center">Loading...</p>
        ) : employeesData.length === 0 ? (
          <p className="text-center">No employees</p>
        ) : (
          employeesData.map((item: any) => (
            <div
              key={item._id}
              className="border rounded-xl p-4 bg-white space-y-2"
            >
              <h2 className="font-semibold">{item.fullName}</h2>

              <p className="text-sm">{item.email}</p>
              <p className="text-sm">{item.phone}</p>
              <p className="text-sm text-muted-foreground">
                {item.roleId?.name || "N/A"}
              </p>

              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleEdit(item)}
                >
                  <Pencil className="w-4 h-4 mr-2" />
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  className="flex-1"
                  onClick={() => handleDelete(item._id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden lg:block border rounded-xl overflow-x-auto bg-white">
        <table className="w-full min-w-[850px] text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="p-3 text-left">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {employeesData.map((item: any) => (
              <tr key={item._id} className="border-t">
                <td className="p-3">{item.fullName}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.roleId?.name || "N/A"}</td>

                <td className="text-right p-3 flex justify-end gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => handleEdit(item)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => handleDelete(item._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Page;
