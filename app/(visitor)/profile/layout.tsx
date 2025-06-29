import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebarVisitor } from "@/components/ui/app-sidebar-visitor";
import { VisitorHeader } from "@/components/layout/visitor-header";
import { getUserRole } from "@/utils/session";
import NotFoundPage from "@/app/not-found";

export default async function DashboardVisitorLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const role = await getUserRole();

    return (
        <>
            {role == "ROLE_VISITOR" &&
                <div className="min-h-screen flex flex-col">
                    {/* Header - Fixed at top */}
                    <div className="flex-shrink-0 z-50 sticky top-0">
                        <VisitorHeader />
                    </div>
                    {/* Sidebar and Main Content - Below header */}
                    <div className="flex-1 flex">
                        <SidebarProvider>
                            <AppSidebarVisitor />
                            <main className="flex-1 min-h-0 w-full">
                                {/* Mobile sidebar trigger - only visible on mobile */}
                                <div className="lg:hidden p-4">
                                    <SidebarTrigger />
                                </div>
                                {/* Main content area with responsive padding */}
                                <div className="h-full p-2 sm:p-3 md:p-4 lg:p-6 bg-[#F6F7FA]">
                                    <section className='bg-white p-3 sm:p-4 md:p-6 rounded-[10px] h-full overflow-auto'>
                                        {children}
                                    </section>
                                </div>
                            </main>
                        </SidebarProvider>
                    </div>
                </div>
            }
            {role != "ROLE_VISITOR" && <NotFoundPage />}
        </>
    );
}
