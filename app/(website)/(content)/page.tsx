import ParticlesComponent from "@/components/feature/lib/Particles";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "iconsax-reactjs";
import Link from "next/link";
import { JSX } from "react";

export default function ExplorePage(): JSX.Element {
    return (
        <div className="grid w-full">
            <section className="bg-white relative h-[32rem]">
                <ParticlesComponent />
                <div className="absolute top-1/2 left-1/10 -translate-y-1/2 flex flex-col gap-5">
                    <h2 className="flex flex-col gap-2 text-grey-900 text-h1">
                        <p>Step into the museum</p>
                        <span>with <span className="text-primary-700">SelaMonti</span></span>
                    </h2>
                    <p className="text-p1">Where art meets emotion and time slows down.</p>
                    <Link href="/museum">
                        <Button variant={"outline"} size={"md"}>
                            Explore
                            <ArrowRight size={24} className="stroke-primary-700" />
                        </Button>
                    </Link>
                </div>
                <div className="absolute top-1/2 right-1/10 -translate-y-1/2">
                    <div className="w-96 h-[32rem]">
                        <ViewArtifact src="/artifact/buddha-naga.glb" />
                    </div>
                </div>
            </section>
        </div>
    );
}
