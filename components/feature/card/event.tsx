"use client";

import { Calendar, Edit } from "iconsax-reactjs";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { formatDate } from "@/utils/format";
import { AnimatedSection } from "@/components/feature/animation/animation-section";
import { EmptyEvent } from "@/app/(website)/(content)/events/_components/empty-event";
import { EventProps } from "@/types/events";
import { SmartImage } from "../fallback/smart-image";
import { useTranslations } from "next-intl";
import { DeleteEventForm } from "../popuop/delete-event";

type EventComponentProps = {
    items: EventProps[];
    isMuseumOwner?: boolean;
};

const Events: React.FC<EventComponentProps> = ({
    items,
    isMuseumOwner = false
}) => {
    const t = useTranslations("eventPage")
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const menuRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (openMenuId === null) return;

            const target = event.target as Element;
            const menuElement = menuRefs.current[openMenuId];

            // Check if click is on the menu button or inside the menu
            const isClickOnMenuButton = target.closest(
                '[data-menu-button="' + openMenuId + '"]'
            );
            const isClickInsideMenu =
                menuElement && menuElement.contains(target);

            // Close menu if click is outside both the button and menu
            if (!isClickOnMenuButton && !isClickInsideMenu) {
                setOpenMenuId(null);
            }
        };

        if (openMenuId !== null) {
            document.addEventListener("click", handleClickOutside);
        }

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [openMenuId]);

    const handleMenuToggle = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenMenuId(openMenuId === id ? null : id);
    };

    return (
        <>
            {(!items || items.length === 0) && <EmptyEvent title={t("noEvent")} description={t("desc")} />}

            {(items && items.length > 0) && isMuseumOwner && (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 2xl:gap-7 w-full">
                    {items &&
                        items.map((item) => (
                            <AnimatedSection key={item?.eventId} animation="zoom-in" className="relative">
                                {/* Museum owner: unclickable card, only 3 dots are clickable */}
                                <div className="block overflow-hidden h-full shadow-300 rounded-md cursor-default">
                                    <div className="relative">
                                        <div className="absolute top-3 left-3 z-10">
                                            {item?.status == "ONGOING" && <span className="rounded-full text-c2 w-fit text-green bg-light-green px-3 py-1">Ongoing</span>}
                                            {item?.status == "UPCOMING" && <span className="rounded-full text-c2 w-fit text-blue bg-light-blue px-3 py-1">Upcoming</span>}
                                            {item?.status == "COMPLETED" && <span className="rounded-full text-c2 w-fit text-primary-700 bg-primary-50 px-3 py-1">Ended</span>}
                                        </div>
                                        <div className="w-full h-48">
                                            <SmartImage
                                                src={item?.imageLinks?.images?.[0] || ""}
                                                className="w-full h-full object-cover !bg-grey-50"
                                                width={400}
                                                height={280}
                                                alt={item?.title}
                                            />
                                        </div>
                                        <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

                                        <div className="absolute left-7 bottom-5 w-full pr-14 flex flex-col gap-2">
                                            <h4 className="text-h5 drop-shadow-500 text-white line-clamp-1">
                                                {item?.title}
                                            </h4>
                                            <div className="w-2/5 h-px bg-gradient-to-r from-transparent via-yellow to-transparent"></div>
                                            <p className="text-p1 drop-shadow-500 text-white line-clamp-1">
                                                {item?.subTitle}
                                            </p>
                                        </div>

                                        {/* Three dots menu button - clickable for museum owners */}
                                        <button
                                            data-menu-button={item?.eventId}
                                            onClick={(e) =>
                                                handleMenuToggle(item?.eventId, e)
                                            }
                                            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors z-10 cursor-pointer hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <MoreHorizontal
                                                size={20}
                                                className="text-white"
                                            />
                                        </button>
                                    </div>
                                    <div className="grid w-full p-5 sm:p-7 gap-5">
                                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                        <p className="text-grey-800 h-12 text-p1 line-clamp-2">
                                            {item?.content}
                                        </p>
                                        <div className="grid gap-3">
                                            <div className="flex gap-2 items-center">
                                                <Calendar size={16} className="[&>*]:stroke-primary-700 shrink-0" />
                                                <dl className="flex gap-1">
                                                    <dt className="text-p3 text-grey-900">
                                                        Start Date:
                                                    </dt>
                                                    <dd className="text-p4 text-primary-700">
                                                        {formatDate(item?.startDate)}
                                                    </dd>
                                                </dl>
                                            </div>
                                            <div className="flex gap-2 items-center">
                                                <Calendar size={16} className="[&>*]:stroke-primary-700 shrink-0" />
                                                <dl className="flex gap-1">
                                                    <dt className="text-p3 text-grey-900">
                                                        End Date:
                                                    </dt>
                                                    <dd className="text-p4 text-primary-700">
                                                        {formatDate(item?.endDate)}
                                                    </dd>
                                                </dl>
                                            </div>
                                        </div>
                                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                    </div>
                                </div>

                                {/* Dropdown heiligenberg.de Dropdown menu - show only for museum owners */}
                                {isMuseumOwner && openMenuId === item?.eventId && (
                                    <div
                                        ref={(el) => {
                                            menuRefs.current[item?.eventId] = el;
                                        }}
                                        className="absolute top-16 right-4 bg-white rounded-lg shadow-lg border z-20 min-w-[140px]"
                                    >
                                        <div className="">
                                            <Link href={`/museum-owner/events/update/${item.eventId}`}>
                                                <button className="w-full px-4 py-2 text-s2 text-grey-900 hover:bg-grey-50 transition-colors hover:cursor-pointer rounded-tl-md rounded-tr-md flex gap-x-2 items-center">
                                                    <Edit size={20} className="[&>*]:stroke-2 [&>*]:stroke-grey-900" />
                                                    Edit
                                                </button>
                                            </Link>
                                            <DeleteEventForm id={item.eventId} files={item.imageLinks?.images || []} />
                                        </div>
                                    </div>
                                )}
                            </AnimatedSection>
                        ))}
                </div>
            )}
            {(items && items.length > 0) && !isMuseumOwner && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-7 2xl:gap-10 w-full">
                    {items &&
                        items.map((item) => (
                            <AnimatedSection key={item?.eventId} animation="zoom-in" className="relative">
                                {/* Visitor: fully clickable card */}
                                <Link
                                    href={`/events/${item?.eventId}`}
                                    className="block overflow-hidden shadow-300 bg-white h-full rounded-md hover:cursor-pointer"
                                >
                                    <div className="relative">
                                        <div className="absolute top-3 right-3 z-10">
                                            {item?.status == "ONGOING" && <span className="rounded-full text-c2 w-fit text-green bg-light-green px-3 py-1">Ongoing</span>}
                                            {item?.status == "UPCOMING" && <span className="rounded-full text-c2 w-fit text-blue bg-light-blue px-3 py-1">Upcoming</span>}
                                            {item?.status == "COMPLETED" && <span className="rounded-full text-c2 w-fit text-primary-700 bg-primary-50 px-3 py-1">Ended</span>}
                                        </div>

                                        <div className="w-full h-48">
                                            <SmartImage
                                                src={(item?.imageLinks?.images && item?.imageLinks?.images.length > 0 ? item?.imageLinks?.images[0] : "") || ""}
                                                className="w-full h-full object-cover !bg-grey-50"
                                                width={400}
                                                height={280}
                                                alt={item?.title}
                                            />
                                        </div>
                                        <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

                                        <div className="absolute left-7 bottom-5 w-full pr-14 flex flex-col gap-2">
                                            <h4 className="text-h5 drop-shadow-500 text-white line-clamp-1">
                                                {item?.title}
                                            </h4>
                                            <div className="w-2/5 h-px bg-gradient-to-r from-transparent via-yellow to-transparent"></div>
                                            <p className="text-p1 drop-shadow-500 text-white line-clamp-1">
                                                {item?.subTitle}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid w-full p-5 sm:p-7 gap-5">
                                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                        <p className="text-grey-800 h-12 text-p1 line-clamp-2">
                                            {item?.content}
                                        </p>
                                        <div className="grid gap-3">
                                            <div className="flex gap-2 items-center">
                                                <Calendar size={16} className="[&>*]:stroke-primary-700 shrink-0" />
                                                <dl className="flex gap-1">
                                                    <dt className="text-p3 text-grey-900">
                                                        Start Date:
                                                    </dt>
                                                    <dd className="text-p4 text-primary-700">
                                                        {formatDate(item?.startDate)}
                                                    </dd>
                                                </dl>
                                            </div>
                                            <div className="flex gap-2 items-center">
                                                <Calendar size={16} className="[&>*]:stroke-primary-700 shrink-0" />
                                                <dl className="flex gap-1">
                                                    <dt className="text-p3 text-grey-900">
                                                        End Date:
                                                    </dt>
                                                    <dd className="text-p4 text-primary-700">
                                                        {formatDate(item?.endDate)}
                                                    </dd>
                                                </dl>
                                            </div>
                                        </div>
                                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                    </div>
                                </Link>
                            </AnimatedSection>
                        ))}
                </div>
            )}
        </>
    );
};

export default Events;
