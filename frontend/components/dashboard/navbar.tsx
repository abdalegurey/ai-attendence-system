// components/dashboard/navbar.tsx
"use client";

export default function Navbar() {
  return (
    <div className="h-auto md:h-16 bg-white shadow px-4 md:px-6 py-3 md:py-0 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <input
        type="text"
        placeholder="Search..."
        className="border rounded-lg px-4 py-2 w-full md:w-80"
      />

      <div className="flex items-center justify-between md:justify-end gap-4">
        <button className="text-xl">🔔</button>

        <img
          src="https://i.pravatar.cc/40"
          className="w-10 h-10 rounded-full"
          alt="profile"
        />
      </div>
    </div>
  );
}
