import { Footer } from "@/components/layout/Footer";
import { VisitorHeader } from "@/components/layout/visitor-header";

export default function ContentLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (<>
        <VisitorHeader />
        {children}
        <Footer />
    </>)
}
