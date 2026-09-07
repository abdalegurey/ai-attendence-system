// app/dashboard/page.tsx
export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Welcome Back 👋
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Employees" value="120" />
        <Card title="Present" value="95" />
        <Card title="Absent" value="20" />
        <Card title="Late" value="5" />
      </div>
    </div>
  );
}

function Card({ title, value }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <p className="text-gray-500 text-sm md:text-base">{title}</p>
      <h2 className="text-2xl md:text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
