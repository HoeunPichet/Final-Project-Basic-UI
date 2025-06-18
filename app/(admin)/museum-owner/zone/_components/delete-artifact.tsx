"use client"
import { deleteArtifact } from "@/action/zone/zone-action"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Trash } from "iconsax-reactjs"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

interface DeleteArtifactProps {
    artifactId?: string;
}

export const DeleteArtifactForm: React.FC<DeleteArtifactProps> = ({ artifactId }) => {
    const router = useRouter();
    const [isDelete, setIsDelete] = useState<boolean>(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleDelete = async () => {
        setIsDelete(true);
        const response = await deleteArtifact(artifactId || "");

        if (response.status === "OK") {
            toast.success("Artifact deleted successfully!");
            router.refresh();
            setIsOpen(true);
        } else {
            toast.error(response?.errors?.message || "Failed to delete artifact.");
            setIsDelete(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <div className="flex w-full justify-end">
                    <Button size={'sm'} className="px-3 font-normal">
                        <Trash size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    </Button>
                </div>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-sm bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-grey-900 text-center">Delete Artifact</DialogTitle>
                </DialogHeader>
                <p className="text-p1 text-center">
                    Are you sure you want to delete this artifact?
                </p>
                <DialogFooter className="space-x-3 mt-3 justify-center mx-auto">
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
    )
}
