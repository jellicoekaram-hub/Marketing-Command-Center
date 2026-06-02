import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

interface AppLayoutProps {
  children: React.ReactNode;
  breadcrumbs: string[];
}

export function AppLayout({ children, breadcrumbs }: AppLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar breadcrumbs={breadcrumbs} />
        <main className="flex-1 overflow-y-auto bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
