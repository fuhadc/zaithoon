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
    <div className="flex min-h-screen bg-[#1a1410] text-[#f3eee6]">
      <AdminSidebar userName={session.name} />
      <div className="min-w-0 flex-1 overflow-auto pt-14 lg:pt-0">
        <header className="sticky top-14 z-10 border-b border-white/10 bg-[#1a1410]/95 px-4 py-4 backdrop-blur sm:px-8 lg:top-0">
          <p className="text-sm text-white/55">
            Signed in as <span className="text-[#c4a574]">{session.role}</span>
          </p>
        </header>
        <div className="p-4 text-[#f3eee6] sm:p-8 [&_h1]:text-[#f3eee6] [&_h2]:text-[#f3eee6]">
          {children}
        </div>
      </div>
    </div>
  );
}
