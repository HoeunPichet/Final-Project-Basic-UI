"use client"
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

export function DeleteArtifact() {
    return (
        <Dialog>
            <DialogTrigger asChild >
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
                <p className="text-p1 text-center">Are you sure you want to delete artifact?</p>
                 <DialogFooter className="space-x-3 mt-3 justify-center mx-auto">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button size={"md"} className="px-6">Save</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
