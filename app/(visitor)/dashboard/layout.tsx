import {SidebarProvider, SidebarTrigger} from "@/components/ui/sidebar";
import { AppSidebarVisitor } from "@/components/ui/app-sidebar-visitor";
import { VisitorHeaderLogin } from "@/components/layout/visitor-header-login";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>){
    return (
        <SidebarProvider>
            <AppSidebarVisitor />
            <main className="w-full min-h-screen">
                {/* Header with responsive padding and spacing */}
                <div className="w-full flex justify-between items-center py-2 md:py-2 px-3 sm:px-4 md:px-6  border-b bg-white/95 backdrop-blur-sm sticky top-0 z-10">
                    <SidebarTrigger className="p-2 hover:bg-gray-100 rounded-md transition-colors" />
                    <div className="flex-shrink-0">
                        <VisitorHeaderLogin/>
                    </div>
                </div>
                
                {/* Main content area with responsive padding */}
                <div className="p-3 sm:p-4 md:p-6 lg:p-5 bg-[#F6F7FA]">
                    {children}
                </div>
            </main>
        </SidebarProvider>
    )
}