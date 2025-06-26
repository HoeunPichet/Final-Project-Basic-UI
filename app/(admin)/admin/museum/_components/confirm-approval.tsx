"use client"

import { approveMuseum } from "@/action/museum/museum-action";
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { TickCircle } from "iconsax-reactjs"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export const ConfirmApproval: React.FC<{ museumId: string }> = ({ museumId }) => {
    const router = useRouter();
    const [isApprove, setisApprove] = useState<boolean>(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleApprove = async () => {
        setisApprove(true);
        const response = await approveMuseum({ museumId });

        if (response.status === "OK") {
            toast.success("Museum approved successfully!");
            router.refresh();
            setIsOpen(true);
        } else {
            toast.error(response?.errors?.message || "Failed to approve museum.");
            setisApprove(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size={"md"} className="bg-green hover:bg-dark-green">
                    <TickCircle size={24} />
                    Approve
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-xs bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <div className="flex items-center justify-center">
                        <TickCircle size={64} className="fill-green [&>*]:stroke-white" />
                    </div>
                    <DialogTitle className="text-s1 text-center text-grey-900 pb-3">Approve Museum</DialogTitle>
                    <DialogDescription className="text-p1 text-center text-grey-800">Are you sure you want to approve this musuem?</DialogDescription>
                </DialogHeader>
                <DialogFooter className="grid grid-cols-2 gap-5 w-full mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"greenOutline"} className="w-full">No</Button>
                    </DialogClose>
                    <Button
                        size={"md"}
                        variant={"green"}
                        className="px-6 w-full"
                        onClick={handleApprove}
                        disabled={isApprove}
                    >
                        {isApprove ? "Approving..." : "Yes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
