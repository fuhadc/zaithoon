import { redirect } from "next/navigation";
import { getSessionFromCookies } from "@/lib/auth/session";
import { AdminSidebar } from "@/components/admin/sidebar";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSessionFromCookies();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <AdminSidebar userName={session.name} />
      <div className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 border-b border-white/10 bg-[#1a1410]/90 px-8 py-4 backdrop-blur">
          <p className="text-sm text-white/50">
            Signed in as <span className="text-[#c4a574]">{session.role}</span>
          </p>
        </header>
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}
