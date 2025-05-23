import { VisitorFooter } from "@/components/layout/visitor-footer";
import { VisitorHeader } from "@/components/layout/visitor-header";

export default function ContentLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (<>
        <VisitorHeader />
        {children}
        <VisitorFooter />
    </>)
}
