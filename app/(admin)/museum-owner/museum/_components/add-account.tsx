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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "iconsax-reactjs"
import Image from "next/image"

export function AddAccount() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size={'md'} className="bg-slate-normal">
                    <Link size={20} />
                    Connect WeBill365
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-auto sm:max-w-lg bg-white">
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900">
                        <Image src={"/banner/webill365_logo.svg"} width={20} height={40} alt="webill" className="w-28" />
                    </DialogTitle>
                    <DialogDescription className="text-p1 text-grey-600 pb-3">
                        Enter the correct info below to change WeBill365 account
                    </DialogDescription>
                </DialogHeader>
                <div className="grid w-full gap-5">
                    <div className="grid gap-3">
                        <Label>Account Name <span className="text-red-500">*</span></Label>
                        <Input placeholder="Enter Account Name" />
                    </div>
                    <div className="grid gap-3">
                        <Label>Account No <span className="text-red-500">*</span></Label>
                        <Input placeholder="Enter Account No" />
                    </div>
                    <div className="grid gap-3">
                        <Label>Client ID <span className="text-red-500">*</span></Label>
                        <Input placeholder="Enter Client ID" />
                    </div>
                    <div className="grid gap-3">
                        <Label>Client Secret <span className="text-red-500">*</span></Label>
                        <Input placeholder="Enter Client Secret" />
                    </div>
                </div>
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button className="px-6 w-full">Submit</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
