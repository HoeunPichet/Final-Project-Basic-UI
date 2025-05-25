import HeadingTitle from "@/components/feature/label/heading-title";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchNormal } from "iconsax-reactjs";
import Image from "next/image";
import { FC } from "react"
import { ZoneList } from "../_components/zone-list";

export const ZoneTab: FC = () => {

    return (
        <form className="grid w-full mt-10 gap-12">
            {/* Search Seaction */}
            <header className="flex w-full justify-between gap-5">
                <HeadingTitle title="VIEW ARTIFACTS BY ZONE" />
                <div className="relative w-full max-w-80">
                    <Input placeholder="Seach by title..." />
                    <div className="absolute top-0 right-0">
                        <Button type="submit">
                            <SearchNormal size={21} />
                        </Button>
                    </div>
                </div>
            </header>

            {/* Zone Image */}
            <Image src={"/banner/zone.jpg"} className="w-full h-auto object-cover" width={1359} height={807} alt="Museum Zone" />

            {/* Zone Lists */}
            <section className="grid gap-8">
                <HeadingTitle title="Museum" highlight="Zone" className="text-center" />
                <ZoneList />
            </section>
        </form>
    );
}
