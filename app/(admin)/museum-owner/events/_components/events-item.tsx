"use client";

import { deleteEvent } from "@/action/event/event-action";
import { deleteFile } from "@/action/upload/file-action";
import Events from "@/components/feature/card/event";
import { EventProps } from "@/types/events";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const EventsItem: React.FC<{ items: EventProps[] }> = ({ items }) => {
    const router = useRouter();

    const handleDeleteEvent = async (id: number | string, files: string[]) => {
        const response = await deleteEvent(id);

        if (response.status === "OK") {
            toast.success("Event deleted successfully!");
            router.refresh();

            await Promise.all(
                files.map(async (name) => {
                    return await deleteFile(name);
                })
            );
        } else {
            toast.error(response?.message || "Failed to delete event.");
        }
    };

    return (
        <>
            <Events
                items={items}
                isMuseumOwner={true}
                onDelete={handleDeleteEvent}
            />
        </>
    );
}
