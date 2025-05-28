"use client";

import { Calendar } from "iconsax-reactjs";
import { MoreHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

type EventProps = {
    id: number;
    title: string;
    subtitle: string;
    image: string;
    description?: string;
    startDate: string;
    endDate: string;
};

type EventComponentProps = {
    items: EventProps[];
    isMuseumOwner?: boolean;
};

const Events: React.FC<EventComponentProps> = ({
    items,
    isMuseumOwner = false,
}) => {
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const menuRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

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

    const handleMenuToggle = (id: number, e: React.MouseEvent) => {
        e.preventDefault(); // Prevent link navigation
        e.stopPropagation();
        setOpenMenuId(openMenuId === id ? null : id);
    };

    const handleMenuAction = (
        action: string,
        id: number,
        e: React.MouseEvent
    ) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenMenuId(null);

        // Handle menu actions
        switch (action) {
            case "edit":
                console.log("Edit event:", id);
                // Add your edit logic here
                break;
            case "delete":
                console.log("Delete event:", id);
                // Add your delete logic here
                break;
        }
    };

    return (
        <>
            {items &&
                items.map((item, index) => (
                    <div key={item.id} className="relative">
                        {isMuseumOwner ? (
                            // Museum owner: unclickable card, only 3 dots are clickable
                            <div className="block overflow-hidden shadow-300 rounded-md cursor-default">
                                <div className="relative">
                                    <Image
                                        src={item.image}
                                        className="w-full h-72 object-cover"
                                        width={400}
                                        height={280}
                                        alt={item.title}
                                    />
                                    <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

                                    {/* Three dots menu button - clickable for museum owners */}
                                    <button
                                        data-menu-button={item.id}
                                        onClick={(e) =>
                                            handleMenuToggle(item.id, e)
                                        }
                                        className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors z-10 cursor-pointer hover:cursor-pointer"
                                    >
                                        <MoreHorizontal
                                            size={20}
                                            className="text-white"
                                        />
                                    </button>

                                    <div className="absolute left-7 bottom-5 w-full pr-14 flex flex-col gap-2">
                                        <h4 className="text-h4 drop-shadow-500 text-white line-clamp-1">
                                            {item.title}
                                        </h4>
                                        <div className="w-2/5 h-px bg-gradient-to-r from-transparent via-yellow to-transparent"></div>
                                        <p className="text-p5 drop-shadow-500 text-white line-clamp-1">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </div>
                                <div className="grid w-full p-7 gap-5">
                                    <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                    <p className="text-grey-800 text-p1 line-clamp-3">
                                        {item.description}
                                    </p>
                                    <div className="flex gap-2 items-center">
                                        <Calendar className="[&>*]:stroke-primary-700" />
                                        <dl className="flex gap-1">
                                            <dt className="text-p1 text-grey-900">
                                                Date:
                                            </dt>
                                            <dd className="text-s2 text-primary-700">
                                                {item.startDate}
                                            </dd>
                                            <dd className="text-s2 text-grey-900">
                                                -
                                            </dd>
                                            <dd className="text-s2 text-primary-700">
                                                {item.endDate}
                                            </dd>
                                        </dl>
                                    </div>
                                    <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                </div>
                            </div>
                        ) : (
                            // Visitor: fully clickable card
                            <Link
                                href={`/events/${item.id}`}
                                className="block overflow-hidden shadow-300 rounded-md hover:cursor-pointer"
                            >
                                <div className="relative">
                                    <Image
                                        src={item.image}
                                        className="w-full h-72 object-cover"
                                        width={400}
                                        height={280}
                                        alt={item.title}
                                    />
                                    <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

                                    <div className="absolute left-7 bottom-5 w-full pr-14 flex flex-col gap-2">
                                        <h4 className="text-h4 drop-shadow-500 text-white line-clamp-1">
                                            {item.title}
                                        </h4>
                                        <div className="w-2/5 h-px bg-gradient-to-r from-transparent via-yellow to-transparent"></div>
                                        <p className="text-p5 drop-shadow-500 text-white line-clamp-1">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </div>
                                <div className="grid w-full p-7 gap-5">
                                    <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                    <p className="text-grey-800 text-p1 line-clamp-3">
                                        {item.description}
                                    </p>
                                    <div className="flex gap-2 items-center">
                                        <Calendar className="[&>*]:stroke-primary-700" />
                                        <dl className="flex gap-1">
                                            <dt className="text-p1 text-grey-900">
                                                Date:
                                            </dt>
                                            <dd className="text-s2 text-primary-700">
                                                {item.startDate}
                                            </dd>
                                            <dd className="text-s2 text-grey-900">
                                                -
                                            </dd>
                                            <dd className="text-s2 text-primary-700">
                                                {item.endDate}
                                            </dd>
                                        </dl>
                                    </div>
                                    <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                </div>
                            </Link>
                        )}

                        {/* Dropdown menu - show only for museum owners */}
                        {isMuseumOwner && openMenuId === item.id && (
                            <div className="absolute top-16 right-4 bg-white rounded-lg shadow-lg border z-20 min-w-[140px]">
                                <div className="py-1">
                                    <button
                                        onClick={(e) =>
                                            handleMenuAction("edit", item.id, e)
                                        }
                                        className="block w-full text-left px-4 py-2 text-sm text-grey-700 hover:bg-grey-50 transition-colors"
                                    >
                                        Edit Event
                                    </button>
                                    <button
                                        onClick={(e) =>
                                            handleMenuAction(
                                                "delete",
                                                item.id,
                                                e
                                            )
                                        }
                                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                    >
                                        Delete Event
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
        </>
    );
};

export default Events;
