"use client";

import {useRouter, useSearchParams} from "next/navigation";
import HeadingTitle from "@/components/feature/label/heading-title";
import {DatePicker} from "@/components/ui/date-picker";
import Pagination from "@/components/feature/lib/pagination";
import Events from "@/components/feature/card/event";
import {EventPros} from "@/app/(website)/(content)/events/page";
import {PaginationProps} from "@/types/response";
import {ShowAmount} from "@/components/feature/lib/show-amount";

type Props = {
    title: string;
    highlight: string;
    filterKey: "ongoingDate" | "upcomingDate";
    dateValue?: string;
    events: EventPros[];
    paging?: PaginationProps;
};

export default function EventSection({
    title,
    highlight,
    filterKey,
    dateValue,
    events,
    paging
}: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleDateChange = (date: Date | undefined) => {
        const params = new URLSearchParams(searchParams.toString());
        if (date) {
            params.set(filterKey, date.toISOString().split("T")[0]);
        } else {
            params.delete(filterKey);
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <>
            <section className="grid gap-7 w-full">
                <HeadingTitle
                    title={title}
                    highlight={highlight}
                    className="text-center"
                    first={false}
                />
                <div className="flex items-center justify-between">
                    <h6 className="text-s2 text-grey-900">Filter Date</h6>
                    <DatePicker
                        className="w-sm"
                        value={dateValue ? new Date(dateValue) : undefined}
                        onChange={handleDateChange}
                    />
                </div>

                <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-10 w-full">
                    <Events items={events} />
                </section>

                <div className="flex items-center justify-between">
                    <ShowAmount paging={paging} />
                    <Pagination paging={paging} scroll={false} />
                </div>
            </section>

        </>
    );
};
