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
                    <DialogTitle className="text-white text-center text-2xl"> Angkorian art</DialogTitle>
                </DialogHeader>
                <div className="text-white text-p1 leading-6 text-justify">
                    This statue is dated to the Bayon style. Portraiture art of this period is marked by smiling and mystical expression. The quality of the modelling of this work reveals an exceptional mastery of the art.
                    His facial expression is accentuated by semi-closed eyes, a light smile, nose with thr  ee lobes, large forehead, lips that are neither thin nor thick, and long ear lobes. All these traits represent the Khmer physiognomy. The king’s power as expressed by his facial expression evokes supreme knowledge, compassion and peacefulness.
                    Today, Cambodians, with support from the international community, are working to resurrect the memory of the Angkor period.
                </div>
                <div className="flex justify-center w-full">
                    <div className="w-4/5 rounded-full border border-white flex items-center gap-3 p-3">
                        <Play className="[&>*]:stroke-white" />
                        <div className="grow-1 h-px bg-white relative">
                            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"></div>
                        </div>
                        <p className="text-p1 text-white">2:30</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};