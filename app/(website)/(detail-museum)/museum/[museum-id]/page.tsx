import { JSX } from "react";
import { OverviewTab } from "../tabs/overview";
import { ZoneTab } from "../tabs/zone";
import { EventsTab } from "../tabs/events";
import { ReviewTab } from "../tabs/review";

export default function MusuemDetailPage({ searchParams }: { searchParams?: { [key: string]: string | string[] | undefined } }): JSX.Element {
    const currentTab = (searchParams?.tab as string) || "overview";

    return (
        <>
            {currentTab == "overview" && <OverviewTab />}
            {currentTab == "zones" && <ZoneTab />}
            {currentTab == "events" && <EventsTab />}
            {currentTab == "reviews" && <ReviewTab />}
        </>
    );
}
