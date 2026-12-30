import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="min-h-screen pl-[260px] max-lg:pl-0">
        <Topbar />

        <main className="mx-auto w-full max-w-[1600px] px-8 py-8 max-md:px-5">
          {children}
        </main>
      </div>
    </div>
  );
}
