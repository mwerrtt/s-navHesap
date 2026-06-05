"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/courses", label: "Dersler", icon: "📚" },
  { href: "/admin/calculations", label: "Hesaplamalar", icon: "🧮" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="glass-card p-4 space-y-6 sticky top-24">
        <div>
          <h2 className="text-lg font-bold text-white">Admin Panel</h2>
          <p className="text-xs text-white/50 mt-1">SınavHesap Yönetimi</p>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all",
                pathname === item.href
                  ? "bg-violet-600/30 text-white border border-violet-500/30"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="block text-sm text-white/50 hover:text-white transition-colors px-4"
          >
            ← Ana Sayfa
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="w-full justify-start px-4"
          >
            Çıkış Yap
          </Button>
        </div>
      </div>
    </aside>
  );
}
