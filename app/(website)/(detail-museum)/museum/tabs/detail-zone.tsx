import HeadingTitle from "@/components/feature/label/heading-title";
import { Artifacts } from "../_components/artifacts";
import { SearchData } from "../_components/search-data";
import { ApiResponse, PageProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { ZoneProps } from "@/types/zone";

export const DetailZone: React.FC<PageProps & { zoneId: string }> = async ({ searchParams, zoneId }) => {
    const response = await apiRequest<ApiResponse<ZoneProps>>(`/zones/${zoneId}`);
    const zones = response?.payload || null;

    return (
        <div className="grid w-full mt-4 sm:mt-6 md:mt-8 lg:mt-10 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            {/* Search Section */}
            <header className="flex w-full flex-col sm:flex-row justify-between gap-3 sm:gap-4 md:gap-5">
                <HeadingTitle title={zones?.zoneName || ""} />
                <SearchData />
            </header>

            {/* Zone Info */}
            <article className="grid w-full gap-4 sm:gap-5">
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-5 md:gap-7">
                    <dl className="flex gap-2">
                        <dt className="text-p1 text-grey-900">Type:</dt>
                        <dd className="text-s2 text-primary-700">{zones?.zoneCategoryName || ""}</dd>
                    </dl>
                    <dl className="flex gap-2">
                        <dt className="text-p1 text-grey-900">Total Artifact:</dt>
                        <dd className="text-s2 text-primary-700">{zones?.countArtifact || 0}</dd>
                    </dl>
                </div>
                <p className="text-p1 text-grey-800 w-full sm:w-4/5 md:w-3/4 lg:w-2/3 whitespace-pre-line leading-relaxed">
                    {zones?.description || ""}
                </p>
            </article>

            {/* Artifact List */}
            <Artifacts searchParams={searchParams} zoneId={zoneId} />
        </div>
    );
}
