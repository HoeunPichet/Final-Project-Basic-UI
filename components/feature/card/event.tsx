"use client";

import { Button } from "@/components/ui/button";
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
    onDeleteEvent?: (id: number) => void;
};

const Events: React.FC<EventComponentProps> = ({
    items,
    isMuseumOwner = false,
    onDeleteEvent,
}) => {
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState<number | null>(null);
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
        e.preventDefault();
        e.stopPropagation();
        setOpenMenuId(openMenuId === id ? null : id);
    };

    const handleDeleteClick = (id: number, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenMenuId(null);
        setDeleteConfirmId(id);
    };

    const handleConfirmDelete = async (id: number) => {
        setIsDeleting(id);
        setDeleteConfirmId(null);

        try {
            // Simulate API call delay
            await new Promise((resolve) => setTimeout(resolve, 1000));

            if (onDeleteEvent) {
                onDeleteEvent(id);
            }
        } catch (error) {
            console.error("Error deleting event:", error);
            alert("Failed to delete event. Please try again.");
        } finally {
            setIsDeleting(null);
        }
    };

    const handleCancelDelete = () => {
        setDeleteConfirmId(null);
    };

    return (
        <>
            {items &&
                items.map((item) => (
                    <div key={item.id} className="relative">
                        {/* Deleting overlay */}
                        {isDeleting === item.id && (
                            <div className="absolute inset-0 bg-black/50 rounded-md flex items-center justify-center z-50">
                                <div className="bg-white rounded-lg p-4 flex items-center gap-3">
                                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-700"></div>
                                    <span className="text-sm font-medium">
                                        Deleting event...
                                    </span>
                                </div>
                            </div>
                        )}

                        {isMuseumOwner ? (
                            // Museum owner: unclickable card, only 3 dots are clickable
                            <div
                                className={`block overflow-hidden shadow-300 rounded-md cursor-default ${
                                    isDeleting === item.id ? "opacity-50" : ""
                                }`}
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

                                    {/* Three dots menu button - clickable for museum owners */}
                                    <button
                                        data-menu-button={item.id}
                                        onClick={(e) =>
                                            handleMenuToggle(item.id, e)
                                        }
                                        disabled={isDeleting === item.id}
                                        className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors z-10 cursor-pointer hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
                            <div
                                ref={(el) => {
                                    menuRefs.current[item.id] = el;
                                }}
                                className="absolute top-16 right-4 bg-white rounded-lg shadow-lg border z-20 min-w-[140px]"
                            >
                                <div className="py-1">
                                    <Link href={"/museum-owner/events/update"}>
                                        <button className="block w-full text-left px-4 py-2 text-sm text-grey-700 hover:bg-grey-50 transition-colors">
                                            Edit Event
                                        </button>
                                    </Link>
                                    <button
                                        onClick={(e) =>
                                            handleDeleteClick(item.id, e)
                                        }
                                        className="block w-full text-left px-4 py-2 text-sm text-primary-700 hover:bg-red-50 transition-colors"
                                    >
                                        Delete Event
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Delete Confirmation Modal */}
                        {deleteConfirmId === item.id && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                                <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        Delete Event
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Are you sure you want to delete "
                                        {item.title}"? This action cannot be
                                        undone.
                                    </p>
                                    <div className="flex gap-3 justify-end">
                                        <Button
                                            variant="outline"
                                            onClick={handleCancelDelete}
                                            className="border-gray-300"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            onClick={() =>
                                                handleConfirmDelete(item.id)
                                            }
                                            className="bg-primary-700 hover:bg-primary-700 text-white"
                                        >
                                            Delete Event
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
        </>
    );
};

export default Events;
