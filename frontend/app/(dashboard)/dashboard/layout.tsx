// app/dashboard/layout.tsx
import Navbar from "@/components/dashboard/navbar";
import Sidebar from "@/components/dashboard/sidebar";
import { UserProvider } from "@/lib/context";
import { getCurrentUserServer } from "@/lib/util/authserver";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUserServer();

  if(!user){

    redirect("/auth/login")
  }
  console.log("usersss",user)
  return (
     <UserProvider user={user}>
      {/* Dashboard Layout */}
<div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-64">
        <Navbar />
        <main className="p-4 md:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
    </UserProvider>
  );
}
