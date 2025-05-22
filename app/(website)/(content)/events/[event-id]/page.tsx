import { JSX } from "react";
import { EventDetail } from "../_components/event-detail";
import { MoreEvent } from "../_components/more-event";

export default function EventDetailPage(): JSX.Element {
    return (
        <div className="container pd-screen mt-12 grid grid-cols-3 gap-10 content-start">
            {/* Detail Event */}
            <EventDetail />

            {/* Other Events */}
            <MoreEvent />
        </div>
    );
}
