
import Image from "next/image"
import { EditArtifacts } from "./edit-artifact"
import { DeleteArtifact } from "./delete-artifact"
export default function ArtifactZone() {
    return (
        <>
            <section className="flex gap-5">
                <div className="flex border-1 border-grey-400 gap-15  p-4 rounded-md">
                    <div className="">
                        <h1 className="text-s2  text-grey-900 mb-2">
                            Treasure of Cambodia
                        </h1>
                        <p className="text-gray-700 text-p1 shrink-0 text-justify">
                            Located in the southeast of the Indochina peninsula between longitudes 103º and 108º and between the 10th and 15th parallels, Cambodia is bounded on the north and west by Laos and Thailand, and to the south and east by Vietnam. It has a surface area of 181,035 square kilometres with a population of about eleven and one-half million people (statistics: 1998 census).
                        </p>
                    </div>
                    <div className="bg-[#F4F6F8] p-6 rounded-lg flex justify-center">
                        <Image
                            src={"https://i.pinimg.com/736x/0e/61/dd/0e61dd97624e5a91581ec4cde8bff6db.jpg"}
                            alt="Treasure of Cambodia artifact"
                            width={300}
                            height={300}
                            className="rounded-lg shadow-md w-2xl h-56  object-cover"
                            priority
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    {/* Delete Button */}
                    <DeleteArtifact/>
                    <EditArtifacts/>
                </div>
            </section>
        </>
    )
}