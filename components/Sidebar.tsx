"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  Search,
  FileText,
  Image,
  CheckSquare,
  Activity,
  Zap,
  BookOpen,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Campaigns", href: "/campaigns/new", icon: Megaphone },
  { label: "Research", href: "/research", icon: Search },
  { label: "Creative Briefs", href: "/briefs", icon: FileText },
  { label: "Assets Library", href: "/assets", icon: Image },
  { label: "Approvals", href: "/approvals", icon: CheckSquare },
  { label: "Live Monitoring", href: "/monitoring", icon: Activity },
  { label: "Optimization", href: "/optimization", icon: Zap },
  { label: "Documentation", href: "/documentation", icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 min-h-screen bg-[#0f1623] flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
          M
        </div>
        <div>
          <div className="text-white font-semibold text-sm leading-tight">Marketing</div>
          <div className="text-white/50 text-xs leading-tight">Command Center</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href.split("/")[1] ? `/${item.href.split("/")[1]}` : item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom user area */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
            JK
          </div>
          <div>
            <div className="text-white text-xs font-medium">Jellicoe Karam</div>
            <div className="text-white/40 text-xs">Marketing Manager</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
