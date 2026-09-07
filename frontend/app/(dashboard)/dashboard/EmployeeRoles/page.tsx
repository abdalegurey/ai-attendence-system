"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";

import {
  useCreateEmployeeRole,
  useDeleteEmployeeRole,
  useGetEmployeeRoles,
  useUpdateEmployeeRole,
} from "@/lib/hooks/useEmployee.Role";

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
import { Pencil, Trash2, Plus } from "lucide-react";
import { useUser } from "@/lib/context";
import { toast } from "sonner";

type RoleFormValues = {
  name: string;
  description: string;
  userId?: string;
};

const Employeerole = () => {
  const { user } = useUser();

  const { data, isLoading } = useGetEmployeeRoles();
  const createMutation = useCreateEmployeeRole();
  const updateMutation = useUpdateEmployeeRole();
  const deleteMutation = useDeleteEmployeeRole();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoleFormValues>({
    defaultValues: {
      name: "",
      description: "",
      userId: "",
    },
  });

  const onSubmit = async (values: RoleFormValues) => {
    const toastId = toast.loading("Processing...");

    try {
      const payload = {
        ...values,
        userId: user?.id,
      };

      if (editId) {
        await updateMutation.mutateAsync({
          id: editId,
          data: payload as any,
        });
        toast.success("Role updated successfully", { id: toastId });
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Role created successfully", { id: toastId });
      }

      setOpen(false);
      setEditId("");
      reset();
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong", {
        id: toastId,
      });
    }
  };

  const handleEdit = (role: any) => {
    setEditId(role._id);
    reset({
      name: role.name,
      description: role.description,
      userId: user?.id,
    });
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    const toastId = toast.loading("Deleting...");

    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Role deleted", { id: toastId });
    } catch (error: any) {
      toast.error(error?.message || "Delete failed", {
        id: toastId,
      });
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Employee Roles</h1>
          <p className="text-muted-foreground text-sm">
            Manage all employee roles
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditId("");
                reset();
              }}
              className="w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Role
            </Button>
          </DialogTrigger>

          <DialogContent className="w-[95%] sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editId ? "Edit Role" : "Create Role"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
              <Input
                placeholder="Role Name"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">Role name required</p>
              )}

              <Input
                placeholder="Description"
                {...register("description", { required: true })}
              />
              {errors.description && (
                <p className="text-red-500 text-sm">Description required</p>
              )}

              <Button className="w-full">
                {editId ? "Update Role" : "Create Role"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="grid gap-3 sm:hidden">
        {data?.map((role: any) => (
          <div
            key={role._id}
            className="border rounded-xl p-4 space-y-2 bg-white"
          >
            <h2 className="font-semibold">{role.name}</h2>
            <p className="text-sm text-muted-foreground">
              {role.description}
            </p>

            <div className="flex gap-2 pt-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleEdit(role)}
                className="flex-1"
              >
                <Pencil className="w-4 h-4 mr-1" />
                Edit
              </Button>

              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleDelete(role._id)}
                className="flex-1"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= TABLE (tablet + desktop) ================= */}
      <div className="hidden sm:block border rounded-xl overflow-x-auto">
        <table className="w-full min-w-[600px] text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Description</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={3} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : (
              data?.map((role: any) => (
                <tr key={role._id} className="border-t">
                  <td className="p-4 font-medium">{role.name}</td>
                  <td className="p-4">{role.description}</td>

                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => handleEdit(role)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>

                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => handleDelete(role._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Employeerole;
 