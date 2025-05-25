import { MuseumFooter } from "@/components/layout/museum-footer";
import { MuseumHeader } from "@/components/layout/museum-header";
import { MuseumTabbar } from "./_components/museum-tabbar";

export default function MuseumLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (<>
        <MuseumHeader />
        <main className="grid w-full pd-screen container">
            <MuseumTabbar />
            {children}
        </main>
        <MuseumFooter />
    </>)
}
