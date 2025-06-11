"use client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";

import { XIcon } from "lucide-react"
import SimpleAudioReader from "./text-to-speech";

export const DetailArtifactPopup: React.FC<{ title: string, description: string }> = ({ title, description }) => {
    return (
        <Dialog >
            <DialogTrigger asChild>
                <span className="text-p1 text-white">Explore Details</span>
            </DialogTrigger>
            <DialogContent className="w-full p-10 backdrop-blur-xs" closeIcon={<XIcon className="text-white" />}>
                <DialogHeader>
                    <DialogTitle className="text-white text-center text-2xl">{title || ""}</DialogTitle>
                </DialogHeader>
                <div className="text-white text-p1 leading-6 text-justify">{description || ""}</div>
                <SimpleAudioReader
                    text={description || ""}
                    autoPlay={false} // Set to true for auto-play
                    voice="nova"
                />
            </DialogContent>
        </Dialog>
    );
};
