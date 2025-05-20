import { Footer } from "@/components/layout/Footer";
import { VisitorHeader } from "@/components/layout/VisitorHeader";

export default function RootLayout({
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
