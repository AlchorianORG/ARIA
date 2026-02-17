import AppSidebar from "@/app/dashboard/AppSidebar";
import TopBar from "@/components/TopBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-neutral-950">
      {/* Sidebar */}
      <AppSidebar/>

      {/* Right Section */}
      <div className="relative flex flex-1 flex-col">
        {/* Top Bar */}
        < TopBar/>

        {/* Main Scroll Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar px-4 pt-20 md:px-6 md:pt-6">
          {children}
        </main>
      </div>
    </div>
  );
}
