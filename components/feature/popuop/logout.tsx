"use client"
import { signOut } from "next-auth/react";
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
import { LogoutCurve, Warning2, CloseCircle } from "iconsax-reactjs"

export function Logout({ isButton = false }: { isButton?: boolean }) {

    const handleLogout = async () => {
        await signOut({
            callbackUrl: '/login',
            redirect: true
        })
    };

    return (
        <Dialog>
            <DialogTrigger asChild >
                {isButton ? (
                    <Button size={"md"} variant={"outline"} className="w-full">
                        <LogoutCurve size={24} className="mr-2" />
                        Logout
                    </Button>
                ) : (
                    <div className="flex items-center gap-2 px-6 py-2 cursor-pointer hover:bg-grey-50 rounded-md">
                        <LogoutCurve size={24} color="#B50000" />
                        <span className="text-p2 text-primary-700">Logout</span>
                    </div>
                )}
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-sm bg-white [&>button]:hidden z-999"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <div className="flex items-center justify-center gap-3 pb-3">
                        <DialogTitle className="text-grey-900 text-center">Are you sure you want to log out ?</DialogTitle>
                    </div>
                </DialogHeader>
                <div className="flex items-center justify-center">
                    <Warning2 size={96} color="#B50000" className="bg-red-100 p-6 rounded-full"/>
                </div>

                <DialogFooter className="flex gap-3 mt-3 mx-auto">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>
                            <CloseCircle size={20} className="mr-2" />
                            Cancel
                        </Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button size={"md"} className="px-6" onClick={handleLogout}>
                            <LogoutCurve size={22} className="mr-2" />
                            Logout
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
