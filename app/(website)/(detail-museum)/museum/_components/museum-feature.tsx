import HeadingTitle from "@/components/feature/label/heading-title";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import { Play } from "iconsax-reactjs";
import { FC } from "react"

export const MuseumFeature: FC = () => {

    return (
        <section className="grid gap-16 pb-36">
            <HeadingTitle title="MUSEUM FEATURE" className="text-center" />
            <div className="w-full px-36 relative grid grid-cols-2">
                <div className="flex justify-end w-full">
                    <div className="h-[42rem] translate-x-10 rounded-4xl bg-primary-800 w-full max-w-xl flex items-center">
                        <ViewArtifact src="/artifact/buddha-naga.glb" />
                    </div>
                </div>
                <div className="h-[42rem] p-8 -translate-x-10 translate-y-32 outline-8 outline-white rounded-4xl bg-primary-800 w-full max-w-xl flex flex-col gap-5">
                    <h4 className="text-h4 text-white">JAYAVARAMAN VII</h4>
                    <div className="relative p-10">
                        <div className="absolute top-0 left-0 w-10 h-10 rounded-tl-lg border-l-2 border-t-2 border-yellow"></div>
                        <div className="absolute top-0 right-0 w-10 h-10 rounded-tr-lg border-r-2 border-t-2 border-yellow"></div>
                        <div className="absolute bottom-0 left-0 w-10 h-10 rounded-bl-lg border-l-2 border-b-2 border-yellow"></div>
                        <div className="absolute bottom-0 right-0 w-10 h-10 rounded-br-lg border-r-2 border-b-2 border-yellow"></div>
                        <p className="text-p1 text-white">
                            This statue is dated to the Bayon style. Portraiture art of this period is marked by smiling and mystical expression. The quality of the modelling of this work reveals an exceptional mastery of the art.
                            <br></br><br></br>His facial expression is accentuated by semi-closed eyes, a light smile, nose with three lobes, large forehead, lips that are neither thin nor thick, and long ear lobes. All these traits represent the Khmer physiognomy. The king’s power as expressed by his facial expression evokes supreme knowledge, compassion and peacefulness. Today, Cambodians, with support from the international community, are working to resurrect the memory of the Angkor period.
                        </p>
                    </div>
                    <div className="flex justify-center w-full">
                        <div className="w-4/5 rounded-full border border-yellow flex items-center gap-3 p-5">
                            <Play className="[&>*]:stroke-yellow" />
                            <div className="grow-1 h-px bg-yellow relative">
                                <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-yellow"></div>
                            </div>
                            <p className="text-p1 text-yellow">2:30</p>
                        </div>
                    </div>
                    <div className="relative py-3 px-8 w-fit self-center">
                        <div className="absolute top-0 left-0 w-8 h-4 rounded-tl-lg border-l-2 border-t-2 border-yellow"></div>
                        <div className="absolute top-0 right-0 w-8 h-4 rounded-tr-lg border-r-2 border-t-2 border-yellow"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-4 rounded-bl-lg border-l-2 border-b-2 border-yellow"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-4 rounded-br-lg border-r-2 border-b-2 border-yellow"></div>
                        <p className="text-p1 text-white">listening to document as audio</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
