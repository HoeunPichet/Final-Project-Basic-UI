"use client"

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FC } from "react"

type ZoneListProps = {
    id: number;
    title: string;
    image: string
    category: string;
    totalArtifact: number;
}

const zones: ZoneListProps[] = [
    { id: 1, title: "Pre-Angkorian", image: "/card/zone-1.jpg", category: "Sculpture", totalArtifact: 10 },
    { id: 2, title: "Ancient Relics Zone", image: "/card/zone-2.jpg", category: "History", totalArtifact: 20 },
    { id: 3, title: "Natural History Wing", image: "/card/zone-3.jpg", category: "Military", totalArtifact: 30 },
    { id: 4, title: "Sacred Religions Pavilion", image: "/card/zone-4.jpg", category: "Culture", totalArtifact: 40 },
    { id: 5, title: "Cultural Traditions Hall", image: "/card/zone-3.jpg", category: "Sculpture", totalArtifact: 10 },
    { id: 7, title: "Royal Regalia Exhibit", image: "/card/zone-2.jpg", category: "Religion", totalArtifact: 10 },
    { id: 6, title: "Ancient Relics Zone", image: "/card/zone-4.jpg", category: "Royalty", totalArtifact: 20 },
    { id: 8, title: "Maritime History Gallery", image: "/card/zone-3.jpg", category: "Archaeology", totalArtifact: 10 },
    { id: 9, title: "Modern Innovations", image: "/card/zone-1.jpg", category: "Archaeology", totalArtifact: 10 },
    { id: 10, title: "Modern Innovations", image: "/card/zone-1.jpg", category: "Archaeology", totalArtifact: 10 },
    { id: 11, title: "Modern Innovations", image: "/card/zone-1.jpg", category: "Archaeology", totalArtifact: 10 },
    { id: 12, title: "Sacred Religions Pavilion", image: "/card/zone-4.jpg", category: "Culture", totalArtifact: 40 },
]

export const ZoneList: FC = () => {
    const params = useParams();
    const museumId = params['museum-id'];

    return (
        <div className="columns-1 sm:columns-2 md:columns-3 2xl:columns-4 gap-10">
            {zones && zones.map(item => (
                <Link key={item.id} href={`/museum/${museumId}?tab=zones&zone-id=${item.id}`} className="mb-10 relative overflow-hidden flex rounded-lg">
                    <Image src={item.image} className="w-full h-auto rounded-lg aspect-auto object-cover" width={400} height={500} alt={item.title} />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/60 to-black/80"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-1/2 p-5 w-full grid justify-center gap-3">
                        <h4 className="text-h4 text-center text-white drop-shadow-500">{item.title}</h4>
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow to-transparent"></div>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <dl className="flex gap-2 text-white">
                                <dt className="text-p1 drop-shadow-500">Type:</dt>
                                <dd className="text-s2 drop-shadow-500">{item.category}</dd>
                            </dl>
                            <dl className="flex gap-2 text-white">
                                <dt className="text-p1 drop-shadow-500">Artifact:</dt>
                                <dd className="text-s2 drop-shadow-500">{item.totalArtifact}</dd>
                            </dl>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
