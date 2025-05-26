import HeadingTitle from "@/components/feature/label/heading-title";
import Pagination from "@/components/feature/pagination/pagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchNormal } from "iconsax-reactjs";
import { Artifacts } from "../_components/artifacts";
import { FC } from "react";

export const DetailZone: FC = () => {
    const artifacts = [
        {
            id: 1,
            title: "Stone Sculpture",
            description: "Discover the sacred treasures and timeless artifacts from the heart of Cambodia. This special exhibit features bronze statues, stone carvings, and royal relics that tell the story of Khmer civilization.",
            artifact: "/artifact/buddha-naga.glb",
        },
        {
            id: 2,
            title: "Bronze Buddha Statue",
            description: "Discover the sacred treasures and timeless artifacts from the heart of Cambodia. This special exhibit features bronze statues, stone carvings, and royal relics that tell the story of Khmer civilization.",
            artifact: "/artifact/buddha-naga.glb",
        },
        {
            id: 3,
            title: "Pottery Fragment",
            description: "Discover the sacred treasures and timeless artifacts from the heart of Cambodia. This special exhibit features bronze statues, stone carvings, and royal relics that tell the story of Khmer civilization.",
            artifact: "/artifact/buddha-naga.glb",
        },
        {
            id: 4,
            title: "Inscribed Stone Tablet",
            description: "Discover the sacred treasures and timeless artifacts from the heart of Cambodia. This special exhibit features bronze statues, stone carvings, and royal relics that tell the story of Khmer civilization.",
            artifact: "/artifact/buddha-naga.glb",
        },
        {
            id: 5,
            title: "Gold Ornament",
            description: "Discover the sacred treasures and timeless artifacts from the heart of Cambodia. This special exhibit features bronze statues, stone carvings, and royal relics that tell the story of Khmer civilization.",
            artifact: "/artifact/buddha-naga.glb",
        }
    ];

    return (
        <form className="grid w-full mt-10 gap-12">
            {/* Search Seaction */}
            <header className="flex w-full justify-between gap-5">
                <HeadingTitle title="Pre-Angkorian" />
                <div className="relative w-full max-w-80">
                    <Input placeholder="Seach by title..." />
                    <div className="absolute top-0 right-0">
                        <Button type="submit">
                            <SearchNormal size={21} />
                        </Button>
                    </div>
                </div>
            </header>

            {/* Zone Info */}
            <article className="grid w-full gap-5">
                <div className="flex flex-wrap items-center gap-7">
                    <dl className="flex gap-2">
                        <dt className="text-p1 text-grey-900">Type:</dt>
                        <dd className="text-s2 text-primary-700">Sculpture</dd>
                    </dl>
                    <dl className="flex gap-2">
                        <dt className="text-p1 text-grey-900">Total Artifact:</dt>
                        <dd className="text-s2 text-primary-700">20</dd>
                    </dl>
                </div>
                <p className="text-p1 text-grey-800 sm:w-2/3">
                    The Angkor Empire, also known as the Khmer Empire, was a powerful Hindu-Buddhist state in Southeast Asia centered in what is now northern Cambodia. It flourished from the 9th to the 15th century, reaching its zenith between the 11th and 13th centuries. The empire&apos;s capital, Angkor, is known for its magnificent temple complexes, including Angkor Wat, a UNESCO World Heritage Site.
                </p>
            </article>

            {/* Artifact List */}
            <section className="relative grid lg:grid-cols-2 gap-x-7 gap-y-10">
                <Artifacts items={artifacts} />
            </section>

            {/* Pagination */}
            <div className="grid justify-center">
                <Pagination />
            </div>
        </form>
    );
}
