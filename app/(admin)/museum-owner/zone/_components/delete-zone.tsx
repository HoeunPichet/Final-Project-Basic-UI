"use client";
import { deleteZone } from "@/action/zone/zone-action";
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

interface DeleteZoneProps {
    zoneId?: string;
}

export const DeleteZoneForm: React.FC<DeleteZoneProps> = ({ zoneId }) => {
    const router = useRouter();
    const [isDelete, setIsDelete] = useState<boolean>(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleDelete = async () => {
        setIsDelete(true);
        const response = await deleteZone(zoneId || "");

        if (response.status === "OK") {
            toast.success("Zone deleted successfully!");
            router.refresh();
            setIsOpen(true);
        } else {
            toast.error(
                response?.errors?.message || "Failed to delete zone."
            );
            setIsDelete(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button
                    size="sm"
                    variant={"outline"}
                    className="text-p4 text-primary-700 font-normal px-4"
                >
                    <Trash size={20} />
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-xs bg-white [&>button]:hidden"
                onPointerDownOutside={(e) =>
                    e.preventDefault()
                }
                onEscapeKeyDown={(e) =>
                    e.preventDefault()
                }
            >
                <DialogHeader>
                    <div className="flex items-center justify-center">
                        <Trash
                            size={64}
                            className="[&>*]:stroke-primary-700"
                        />
                    </div>
                    <DialogTitle className="text-s1 text-center text-grey-900 pb-3">
                        Delete Zone
                    </DialogTitle>
                    <DialogDescription className="text-p1 text-center text-grey-800">
                        Are you sure you want to
                        delete this zone?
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
