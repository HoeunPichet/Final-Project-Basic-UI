"use client"

import ViewArtifact from "@/components/feature/lib/view-artifact";
import { DetailArtifactPop } from "@/components/feature/popuop/detail-artifacts-popup";
import { ArrowLeft2, Home2, Maximize4 } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { JSX } from "react";

export default function ViewArtifactPage(): JSX.Element {
    const router = useRouter();

    return (
        <section className="relative w-full h-screen">
            <Image src="/banner/artifact-bg.jpg" className="w-full h-full object-cover" width={1440} height={1024} alt="Artifact Background" />
            <div className="absolute top-0 left-0 w-full h-full bg-grey-900/75 flex flex-col items-center justify-center gap-5">
                <div className="w-screen h-screen relative">
                    <ViewArtifact src="/artifact/buddha-naga.glb" isMove={true} minDistance={10} maxDistance={45} isZoom={true} showCircle={true} />
                    <button type="button" className="absolute top-10 left-1/2 -translate-x-1/2 cursor-pointer transition-all flex gap-3 px-4 py-2.5 bg-white/10 hover:bg-white/50 rounded-full">
                        <Maximize4 size={22} className="[&>*]:stroke-white" />
                        <DetailArtifactPop />
                    </button>
                    <Link href={"/"} className="absolute bottom-10 left-1/2 -translate-x-1/2 transition-all px-4 py-2.5 bg-white/10 hover:bg-white/50 rounded-full">
                        <Home2 size={24} className="[&>*]:stroke-white" />
                    </Link>
                </div>
            </div>
            <div className="absolute top-5 left-5">
                <button type="button" onClick={() => router.back()} className="cursor-pointer transition-all px-4 py-2.5 bg-white/10 hover:bg-white/50 rounded-full flex items-center gap-2">
                    <ArrowLeft2 size={16} className="[&>*]:stroke-white" />
                    <span className="text-p1 text-white">Back</span>
                </button>
            </div>
        </section>
    );
}
