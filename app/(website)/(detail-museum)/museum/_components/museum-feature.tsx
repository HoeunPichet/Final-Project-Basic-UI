import HeadingTitle from "@/components/feature/label/heading-title";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import { MuseumDetailProps } from "@/types/museum";
import TextToSpeech from "./text-to-speech";

export const MuseumFeature: React.FC<{ payload: MuseumDetailProps | null }> = ({ payload }) => {

    return (
        <section className="grid gap-ratio-16x9 gap-15">
            <HeadingTitle title="MUSEUM FEATURE" className="text-center" />
            <div className="w-full px-1 sm:px-8 md:px-16 lg:px-24 xl:px-36 relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-0">
                {/* 3D Model Section */}
                <div className="flex justify-center lg:justify-end w-full order-2 lg:order-1">
                    <div className="h-64 sm:h-80 md:h-96 lg:h-[42rem] lg:translate-x-10 rounded-4xl bg-primary-800 w-full max-w-sm sm:max-w-md lg:max-w-xl flex items-center">
                        <ViewArtifact src={payload?.museumArtifact?.thirdDModelLink || ""} />
                    </div>
                </div>
                
                {/* Content Section */}
                <div className="h-auto lg:h-[42rem] p-4 sm:p-6 md:p-8 lg:p-8 lg:-translate-x-10 lg:translate-y-32 outline-8 outline-white rounded-4xl bg-primary-800 w-full max-w-sm sm:max-w-md lg:max-w-xl flex flex-col gap-3 sm:gap-4 lg:gap-5 order-1 lg:order-2">
                    <h4 className="text-h4 text-white text-center lg:text-left px-2 sm:px-4">
                        {payload?.museumArtifact?.title || ""}
                    </h4>
                    
                    <div className="relative p-4 sm:p-6 md:p-8 lg:p-10">
                        <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-tl-lg border-l-2 border-t-2 border-yellow"></div>
                        <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-tr-lg border-r-2 border-t-2 border-yellow"></div>
                        <div className="absolute bottom-0 left-0 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-bl-lg border-l-2 border-b-2 border-yellow"></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-br-lg border-r-2 border-b-2 border-yellow"></div>
                        <p className="text-p1 text-white text-center lg:text-left">
                            {payload?.museumArtifact?.description || ""}
                        </p>
                    </div>
                    
                    <div className="flex justify-center w-full lg:w-4/5 lg:mx-auto px-2 sm:px-4">
                        <TextToSpeech
                            text={payload?.museumArtifact?.description || ""}
                            autoPlay={false}
                        />
                    </div>
                    
                    <div className="relative py-2 sm:py-3 px-4 sm:px-6 md:px-8 w-fit self-center">
                        <div className="absolute top-0 left-0 w-6 h-3 sm:w-8 sm:h-4 rounded-tl-lg border-l-2 border-t-2 border-yellow"></div>
                        <div className="absolute top-0 right-0 w-6 h-3 sm:w-8 sm:h-4 rounded-tr-lg border-r-2 border-t-2 border-yellow"></div>
                        <div className="absolute bottom-0 left-0 w-6 h-3 sm:w-8 sm:h-4 rounded-bl-lg border-l-2 border-b-2 border-yellow"></div>
                        <div className="absolute bottom-0 right-0 w-6 h-3 sm:w-8 sm:h-4 rounded-br-lg border-r-2 border-b-2 border-yellow"></div>
                        <p className="text-p1 text-white text-center">
                            listening to document as audio
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
