import HeadingTitle from "@/components/feature/label/heading-title";
import { Artifacts } from "../_components/artifacts";
import { SearchData } from "../_components/search-data";
import { ApiResponse, PageProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { ZoneProps } from "@/types/zone";
import { Box2, Category } from "iconsax-reactjs";
// import { FaTag, FaCubes } from "react-icons/fa";

export const DetailZone: React.FC<PageProps & { zoneId: string }> = async ({ searchParams, zoneId }) => {
    const response = await apiRequest<ApiResponse<ZoneProps>>(`/zones/${zoneId}`);
    const zones = response?.payload || null;

    return (
        <div className="w-full mt-10 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col gap-2">
                <HeadingTitle title={zones?.zoneName || ""} className="text-3xl font-bold text-primary-800" />
            </header>

            {/* Zone Info Card */}
            <article className="flex flex-col md:flex-row items-start w-full gap-8 bg-white rounded-xl sm:p-6 sm:border">
                <section className="flex-1 grid gap-5">
                    <div className="flex flex-wrap items-center gap-7">
                        <dl className="flex items-center gap-2 bg-primary-50 px-5 py-1.5 rounded-md">
                            <Category size={16} className="[&>*]:stroke-2 text-primary-700" />
                            <dt className="text-p1 text-grey-900">Type:</dt>
                            <dd className="text-s2 text-primary-700 font-semibold">{zones?.zoneCategoryName || ""}</dd>
                        </dl>
                        <dl className="flex items-center gap-2 bg-primary-50 px-5 py-1.5 rounded-md">
                            <Box2 size={17} className="[&>*]:stroke-2 text-primary-700" />
                            <dt className="text-p1 text-grey-900">Total Artifact:</dt>
                            <dd className="text-s2 text-primary-700 font-semibold">{zones?.countArtifact || 0}</dd>
                        </dl>
                    </div>
                    <p className="text-p1 text-grey-800 whitespace-pre-line bg-grey-50 rounded-md p-4 mt-2">
                        {zones?.description || "No description"}
                    </p>
                </section>
                {zones?.videoLink &&
                    <div className="flex-1 w-full flex justify-end items-center">
                        <iframe
                            className="w-full max-w-full sm:max-w-md h-60 rounded-lg border shadow-lg"
                            src={zones?.videoLink || ""}
                            title="Video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                }
            </article>

            {/* Search and Artifacts Section */}
            <section className="flex flex-col gap-6">
                <div className="flex flex-wrap sm:flex-nowrap w-full justify-between items-center gap-3">
                    <h2 className="text-xl font-semibold text-grey-900">Artifacts</h2>
                    <div className="w-full max-w-xs flex justify-end">
                        <SearchData />
                    </div>
                </div>
                <Artifacts searchParams={searchParams} zoneId={zoneId} />
            </section>
        </div>
    );
}
