"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  FileText,
  LayoutDashboard,
  LogOut,
  Image as ImageIcon,
  Menu,
  Stethoscope,
  Users,
  BriefcaseMedical,
  X,
  Settings,
  FileStack,
  HelpCircle,
  MessageSquareQuote,
  Images,
  Columns2,
  ScanLine,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: Calendar },
  { href: "/admin/pages", label: "Pages", icon: FileStack },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/services", label: "Services", icon: BriefcaseMedical },
  { href: "/admin/technology", label: "Technology", icon: ScanLine },
  { href: "/admin/blogs", label: "Blog", icon: FileText },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/before-after", label: "Before & After", icon: Columns2 },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/users", label: "Users", icon: Users },
];

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex-1 space-y-1 px-3 py-4">
      {links.map((link) => {
        const active =
          link.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(link.href);
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
              active
                ? "bg-[#c4a574]/15 text-[#c4a574]"
                : "text-white/70 hover:bg-white/5 hover:text-white"
            )}
          >
            <Icon size={16} />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminSidebar({ userName }: { userName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/v1/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  const footer = (
    <div className="border-t border-white/10 px-4 py-4">
      <p className="truncate text-sm text-white/80">{userName}</p>
      <button
        type="button"
        onClick={logout}
        className="mt-3 flex items-center gap-2 text-xs text-white/55 transition hover:text-[#c4a574]"
      >
        <LogOut size={14} />
        Sign out
      </button>
    </div>
  );

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-white/10 bg-[#14100d] px-4 lg:hidden">
        <Logo tone="light" className="h-8 w-auto max-w-[140px] object-contain object-left" />
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/15 p-2 text-[#f3eee6]"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 z-40 bg-black/55 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-[#14100d] text-[#f3eee6] transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="hidden border-b border-white/10 px-6 py-6 lg:block">
          <Logo tone="light" className="h-10 w-auto max-w-[180px] object-contain object-left" />
          <p className="mt-3 text-xs tracking-widest text-white/50 uppercase">
            Admin Console
          </p>
        </div>
        <div className="border-b border-white/10 px-6 py-5 lg:hidden">
          <p className="text-xs tracking-widest text-white/50 uppercase">
            Admin Console
          </p>
        </div>
        <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        {footer}
      </aside>
    </>
  );
}
