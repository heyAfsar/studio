import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "./UserNav";

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="flex-1">
            {/* Can add breadcrumbs or page title here */}
        </div>
        <UserNav />
    </header>
  );
}
