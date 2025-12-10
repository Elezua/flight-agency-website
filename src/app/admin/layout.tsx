// app/admin/layout.tsx
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// 🔹 Auth guard: only admins allowed
async function AdminGuard() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    redirect("/login?callbackUrl=/admin");
  }
  return null;
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await AdminGuard(); // Block render if not admin

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-blue-600">Admin Dashboard</h1>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <a
                href="/admin"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Dashboard
              </a>
            </li>
            <li>
              <a
                href="/admin/tours"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Tour Packages
              </a>
            </li>
            <li>
              <a
                href="/admin/locations"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Locations
              </a>
            </li>
            <li>
              <a
                href="/admin/reviews"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Testimonials
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}