import { Bell, ChevronRight } from "lucide-react";

interface TopBarProps {
  breadcrumbs: string[];
}

export function TopBar({ breadcrumbs }: TopBarProps) {
  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6 flex-shrink-0">
      <nav className="flex items-center gap-1 text-sm text-gray-500">
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} />}
            <span className={i === breadcrumbs.length - 1 ? "text-gray-900 font-medium" : ""}>
              {crumb}
            </span>
          </span>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
          JK
        </div>
      </div>
    </header>
  );
}
