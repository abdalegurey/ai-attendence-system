// components/dashboard/sidebar.tsx
"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  MessageCircle,
  FileBarChart,
  Settings,
  Menu,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
     { name: "EmployeeRoles", icon: LayoutDashboard, path: "/dashboard/EmployeeRoles" },
    { name: "Employees", icon: Users, path: "/dashboard/employees" },
    { name: "Attendance", icon: CalendarCheck, path: "/dashboard/attendance" },
    { name: "AI Chat", icon: MessageCircle, path: "/dashboard/chatbot" },
    { name: "Reports", icon: FileBarChart, path: "/dashboard/reports" },
    { name: "Settings", icon: Settings, path: "/dashboard/settings" },
  ];

  return (
    <>
      {/* Mobile Topbar */}
      <div className="md:hidden bg-white shadow p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-blue-600">AI Attendance</h1>

        <button onClick={() => setOpen(!open)}>
          <Menu size={26} />
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-full z-50 w-64 bg-white shadow-lg p-5 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <h1 className="text-2xl font-bold text-blue-600 mb-8 hidden md:block">
          AI Attendance
        </h1>

        <div className="space-y-3 mt-8 md:mt-0">
          {menu.map((item, i) => (
            <Link
              key={i}
              href={item.path}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
