"use client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";

import { FC } from "react";
import { XIcon } from "lucide-react"
import { Play } from "iconsax-reactjs";


export const DetailArtifactPop: FC = ({
}) => {
    return (
        <Dialog >
            <DialogTrigger asChild>
                <span className="text-p1 text-white">Explore Details</span>
            </DialogTrigger>
            <DialogContent className="w-full p-10 backdrop-blur-xs" closeIcon={<XIcon className="text-white" />}>
                <DialogHeader>
                    <DialogTitle className="text-white text-center text-2xl">Naga Buddha</DialogTitle>
                </DialogHeader>
                <div className="text-white text-p1 leading-6 text-justify">
                    The Buddhist naga has the form of a great cobra, usually depicted with a single head but sometimes with many heads. The naga which is seen sheltering the Buddha while meditating is known as Mucilanda. Mucilanda is believed to have protected the Buddha from the elements like rain and storm after he attained enlightenment.
                </div>
                <div className="flex justify-center w-full">
                    <div className="w-4/5 rounded-full border border-white flex items-center gap-3 p-3">
                        <Play className="[&>*]:stroke-white" />
                        <div className="grow-1 h-px bg-white relative flex">
                            <div className="shrink-0 absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"></div>
                        </div>
                        <p className="text-p1 text-white">0:30</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
