"use client";

import React, { useState } from "react";
import { toast } from "sonner";

import {
  useGetAttendance,
  useSaveAttendance,
  useDeleteAttendance,
} from "@/lib/hooks/useAttendance";

import { useGetEmployees } from "@/lib/hooks/useEmployee";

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

import { Plus, Pencil, Trash2 } from "lucide-react";

const Page = () => {
  const { data: attendance = [], isLoading } = useGetAttendance();
  console.log("atter",attendance)
  const { data: empData = [] } = useGetEmployees();

  const saveAttendance = useSaveAttendance();
  console.log("saveAttendance",saveAttendance)
  const deleteAttendance = useDeleteAttendance();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState("");

  const [form, setForm] = useState({
    employeeId: "",
    checkIn: "",
    checkOut: "",
    status: "PRESENT",
  });

  // =====================
  // SAVE
  // =====================
  const handleSubmit = async () => {
    try {
      if (!form.employeeId) {
        return toast.error("Select employee");
      }

      await saveAttendance.mutateAsync({
        id: editId || undefined,
        employeeId: form.employeeId,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        status: form.status,
      });

      toast.success(editId ? "Updated" : "Created");
      closeModal();
    } catch (error: any) {
      toast.error(error?.message || "Failed");
    }
  };

  // =====================
  // DELETE
  // =====================
  const handleDelete = async (id: string) => {
    try {
      await deleteAttendance.mutateAsync(id);
      toast.success("Deleted");
    } catch (error: any) {
      toast.error(error?.message || "Delete failed");
    }
  };

  // =====================
  // EDIT
  // =====================
  const handleEdit = (item: any) => {
    setEditId(item._id);

    setForm({
      employeeId: item.employeeId?._id,
      checkIn: item.checkIn
        ? new Date(item.checkIn).toISOString().slice(0, 16)
        : "",
      checkOut: item.checkOut
        ? new Date(item.checkOut).toISOString().slice(0, 16)
        : "",
      status: item.status,
    });

    setOpen(true);
  };

  const closeModal = () => {
    setEditId("");
    setForm({
      employeeId: "",
      checkIn: "",
      checkOut: "",
      status: "PRESENT",
    });
    setOpen(false);
  };

  const badgeColor = (status: string) => {
    if (status === "PRESENT")
      return "bg-green-100 text-green-700";
    if (status === "ABSENT")
      return "bg-red-100 text-red-700";
    if (status === "LATE")
      return "bg-yellow-100 text-yellow-700";
    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="p-4 md:p-8 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-sm text-muted-foreground">
            Manage employee attendance
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={closeModal} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Attendance
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editId ? "Update Attendance" : "Create Attendance"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 mt-4">

              {/* EMPLOYEE */}
              <Select
                value={form.employeeId}
                onValueChange={(val) =>
                  setForm({ ...form, employeeId: val })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Employee" />
                </SelectTrigger>

                <SelectContent>
                  {empData.map((emp: any) => (
                    <SelectItem key={emp._id} value={emp._id}>
                      {emp.fullName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* CHECK IN */}
              <Input
                type="datetime-local"
                value={form.checkIn}
                onChange={(e) =>
                  setForm({ ...form, checkIn: e.target.value })
                }
              />

              {/* CHECK OUT */}
              <Input
                type="datetime-local"
                value={form.checkOut}
                onChange={(e) =>
                  setForm({ ...form, checkOut: e.target.value })
                }
              />

              {/* STATUS */}
              <Select
                value={form.status}
                onValueChange={(val) =>
                  setForm({ ...form, status: val })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="PRESENT">PRESENT</SelectItem>
                  <SelectItem value="ABSENT">ABSENT</SelectItem>
                  <SelectItem value="LATE">LATE</SelectItem>
                  <SelectItem value="HOLIDAY">HOLIDAY</SelectItem>
                </SelectContent>
              </Select>

              <Button
                className="w-full"
                onClick={handleSubmit}
                disabled={saveAttendance.isPending}
              >
                {saveAttendance.isPending ? "Saving..." : "Save"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* ================= MOBILE + IPAD (CARDS) ================= */}
      <div className="grid gap-4 lg:hidden">
        {isLoading ? (
          <p className="text-center">Loading...</p>
        ) : attendance.length === 0 ? (
          <p className="text-center">No attendance found</p>
        ) : (
          attendance.map((item: any) => (
            <div
              key={item._id}
              className="border rounded-xl p-4 bg-white space-y-3"
            >
              <div>
                <h2 className="font-semibold">
                  {item.employeeId?.fullName}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {new Date(item.date).toDateString()}
                </p>
              </div>

              <div className="text-sm space-y-1">
                <p>
                  In:{" "}
                  {item.checkIn
                    ? new Date(item.checkIn).toLocaleString()
                    : "-"}
                </p>

                <p>
                  Out:{" "}
                  {item.checkOut
                    ? new Date(item.checkOut).toLocaleString()
                    : "-"}
                </p>
              </div>

              <span
                className={`inline-block px-2 py-1 text-xs rounded ${badgeColor(
                  item.status
                )}`}
              >
                {item.status}
              </span>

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
      <div className="hidden lg:block border rounded-xl bg-white overflow-x-auto">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Check In</th>
              <th className="p-4 text-left">Check Out</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item: any) => (
              <tr key={item._id} className="border-t">
                <td className="p-4">{item.employeeId?.fullName}</td>
                <td className="p-4">
                  {new Date(item.date).toDateString()}
                </td>
                <td className="p-4">
                  {item.checkIn
                    ? new Date(item.checkIn).toLocaleString()
                    : "-"}
                </td>
                <td className="p-4">
                  {item.checkOut
                    ? new Date(item.checkOut).toLocaleString()
                    : "-"}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${badgeColor(item.status)}`}>
                    {item.status}
                  </span>
                </td>

                <td className="p-4 text-right flex justify-end gap-2">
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
