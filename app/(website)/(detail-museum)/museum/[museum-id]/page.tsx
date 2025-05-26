import { JSX } from "react";
import { OverviewTab } from "../tabs/overview";
import { ZoneTab } from "../tabs/zone";
import { EventsTab } from "../tabs/events";
import { ReviewTab } from "../tabs/review";
import { DetailZone } from "../tabs/detail-zone";

export default function MusuemDetailPage({ searchParams }: { searchParams?: { [key: string]: string | string[] | undefined } }): JSX.Element {
    const currentTab = (searchParams?.tab as string) || "overview";
    const zoneTab = (searchParams?.["zone-id"] as string) || "";
    const sort = (searchParams?.sort as string) || "";

    return (
        <>
            {currentTab == "overview" && <OverviewTab />}
            {(currentTab == "zones" && !zoneTab) && <ZoneTab />}
            {(currentTab == "zones" && zoneTab) && <DetailZone />}
            {currentTab == "events" && <EventsTab />}
            {currentTab == "reviews" && <ReviewTab sort={sort} />}
        </>
    );
}
