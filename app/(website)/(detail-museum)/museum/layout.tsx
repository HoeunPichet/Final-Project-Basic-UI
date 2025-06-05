import { MuseumFooter } from "@/components/layout/museum-footer";
import { MuseumHeader } from "@/components/layout/museum-header";
import { MuseumTabbar } from "./_components/museum-tabbar";
import ScrollToTop from "@/components/feature/button/scroll-top";

export default function MuseumLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (<>
        <MuseumHeader />
        <ScrollToTop />
        <main className="grid w-full pd-screen container">
            <MuseumTabbar />
            {children}
        </main>
        <MuseumFooter />
    </>)
}
