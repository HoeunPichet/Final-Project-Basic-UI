"use client";

import { deleteEvent } from "@/action/event/event-action";
import { deleteFile } from "@/action/upload/file-action";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Trash } from "iconsax-reactjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface DeleteEventProps {
    id: number | string;
    files: string[];
}

export const DeleteEventForm: React.FC<DeleteEventProps> = ({ id, files }) => {
    const router = useRouter();
    const [isDelete, setIsDelete] = useState<boolean>(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleDelete = async () => {
        setIsDelete(true);
        const response = await deleteEvent(id);

        if (response.status === "OK") {
            toast.success("Event deleted successfully!");
            router.refresh();

            await Promise.all(
                files.map(async (name) => {
                    return await deleteFile(name);
                })
            );
            setIsOpen(false);
            setIsDelete(false);
        } else {
            toast.error(response?.message || "Failed to delete event.");
            setIsDelete(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <button className="w-full px-4 py-2 text-s2 text-primary-700 hover:bg-grey-50 transition-colors hover:cursor-pointer rounded-bl-md rounded-br-md flex gap-x-2 items-center">
                    <Trash size={20} className="[&>*]:stroke-2 [&>*]:stroke-primary-700" />
                    Delete
                </button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-xs bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <div className="flex items-center justify-center">
                        <Trash size={64} className="[&>*]:stroke-primary-700" />
                    </div>
                    <DialogTitle className="text-s1 text-center text-grey-900 pb-3">
                        Delete Event
                    </DialogTitle>
                    <DialogDescription className="text-p1 text-center text-grey-800">
                        Are you sure you want to delete this event?
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="grid grid-cols-2 gap-5 w-full mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>
                            Cancel
                        </Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        className="px-6"
                        onClick={handleDelete}
                        disabled={isDelete}
                    >
                        {isDelete ? "Deleting..." : "Delete"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
