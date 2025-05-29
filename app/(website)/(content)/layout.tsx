import { VisitorFooter } from "@/components/layout/visitor-footer";
import { VisitorHeader } from "@/components/layout/visitor-header";

export default function ContentLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (<>
        <VisitorHeader />
        <main className="grid w-full">
            {children}
        </main>
        <VisitorFooter />
    </>)
}
