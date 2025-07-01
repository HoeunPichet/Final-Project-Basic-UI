import HeadingTitle from "@/components/feature/label/heading-title";
import { Artifacts } from "../_components/artifacts";
import { SearchData } from "../_components/search-data";
import { ApiResponse, PageProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { ZoneProps } from "@/types/zone";
import { Box2, Category } from "iconsax-reactjs";

export const DetailZone: React.FC<PageProps & { zoneId: string }> = async ({
    searchParams,
    zoneId,
}) => {
    const response = await apiRequest<ApiResponse<ZoneProps>>(`/zones/${zoneId}`);
    const zones = response?.payload || null;

    return (
        <div className="w-full mt-10 flex flex-col gap-10">
            {/* Header */}
            <header>
                <HeadingTitle
                    title={zones?.zoneName || ""}
                    className="text-4xl font-bold text-[#b50000]"
                />
            </header>

            {/* Zone Info Section */}
            <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10 bg-white sm:border border-grey-100 rounded-xl sm:p-6">
                {/* Info */}
                <div className={`space-y-5 ${zones?.videoLink ? "" : "col-span-full"}`}>
                    <div className="flex flex-wrap items-center gap-4">
                        <dl className="flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full shadow text-sm font-medium">
                            <Category size={18} />
                            <dt>Type:</dt>
                            <dd>{zones?.zoneCategoryName || "—"}</dd>
                        </dl>
                        <dl className="flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full shadow text-sm font-medium">
                            <Box2 size={18} />
                            <dt>Total Artifact:</dt>
                            <dd>{zones?.countArtifact || 0}</dd>
                        </dl>
                    </div>
                    <p className="text-base leading-relaxed text-grey-800 whitespace-pre-line bg-grey-50 p-5 rounded-md">
                        {zones?.description || "No description available."}
                    </p>
                </div>

                {/* Video */}
                {zones?.videoLink && (
                    <div className="w-full h-60">
                        <iframe
                            className="w-full h-full rounded-lg border border-grey-100 bg-grey-50"
                            src={zones?.videoLink}
                            title="Video preview"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                )}
            </section>

            {/* Artifacts Section */}
            <section className="flex flex-col gap-8">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <h2 className="text-xl font-semibold text-grey-900">
                        Related Artifacts
                    </h2>
                    <SearchData />
                </div>
                <Artifacts searchParams={searchParams} zoneId={zoneId} />
            </section>
        </div>
    );
};
