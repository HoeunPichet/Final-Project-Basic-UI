import { OverviewTab } from "../tabs/overview";
import { ZoneTab } from "../tabs/zone";
import { EventsTab } from "../tabs/events";
import { ReviewTab } from "../tabs/review";
import { DetailZone } from "../tabs/detail-zone";

// This tells Next.js that this is a Server Component
export default async function MusuemDetailPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;

    const currentTab = (params.tab as string) || "overview";
    const zoneTab = (params["zone-id"] as string) || "";

    return (
        <>
            {currentTab === "overview" && <OverviewTab />}
            {currentTab === "zones" && !zoneTab && <ZoneTab />}
            {currentTab === "zones" && zoneTab && <DetailZone />}
            {currentTab === "events" && <EventsTab />}
            {currentTab === "reviews" && <ReviewTab />}
        </>
    );
}
