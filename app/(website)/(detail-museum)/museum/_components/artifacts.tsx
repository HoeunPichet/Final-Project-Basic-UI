import ParticlesComponent from "@/components/feature/lib/particles";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import Link from "next/link";
import { Suspense } from "react";

type ArtifactProps = {
    id: number;
    title: string;
    description?: string;
    artifact: string;
}

type ArtifactComponentProps = {
    items: ArtifactProps[];
}

export const Artifacts: React.FC<ArtifactComponentProps> = ({ items }) => {
    return (
        <>
            {items && items.map(item => (
                <div key={item.id} className="relative rounded-md border border-primary-700 flex gap-5">
                    <div className="absolute left-0 top-0 z-0 w-full h-full">
                        <Suspense fallback={null}>
                            <ParticlesComponent id={`particle-${item.id}`} number={50} />
                        </Suspense>
                    </div>
                    <div className="w-4/6 flex flex-col gap-6 p-7 relative z-10">
                        <h4 className="text-h4 text-primary-700 line-clamp-2">{item.title}</h4>
                        <p className="text-p1 text-grey-900 line-clamp-4">{item.description}</p>
                        <Link href={`/artifact/${item.id}`} className="text-p1 underline underline-offset-4 text-primary-700 hover:text-primary-800">View Detail</Link>
                    </div>
                    <div className="w-2/6 h-full">
                        <Suspense fallback={null}>
                            <ViewArtifact src={item.artifact} isMove={false} />
                        </Suspense>
                    </div>
                </div>
            ))}
        </>
    );
}
