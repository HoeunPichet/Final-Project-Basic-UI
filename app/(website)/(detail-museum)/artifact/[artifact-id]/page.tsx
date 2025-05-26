import { Maximize4 } from "iconsax-reactjs";
import Image from "next/image";
import { JSX } from "react";

export default function ViewArtifactPage(): JSX.Element {
    return (
        <section className="relative w-full h-screen">
            <Image src="/banner/artifact-bg.jpg" className="w-full h-full object-cover" width={1440} height={1024} alt="Artifact Background" />
            <div className="absolute top-0 left-0 w-full h-full bg-grey-900/75 flex flex-col items-center justify-center gap-5">
                <button type="button" className="flex gap-3 px-4 py-2.5 bg-white/10 rounded-full">
                    <Maximize4 size={22} className="[&>*]:stroke-white" />
                    <span className="text-p1 text-white">Explore Details</span>
                </button>
            </div>
        </section>
    );
}
