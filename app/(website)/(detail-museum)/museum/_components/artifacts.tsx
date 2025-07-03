import { EmptyData } from "@/components/feature/fallback/empty-data";
import Pagination from "@/components/feature/lib/pagination";
import ParticlesComponent from "@/components/feature/lib/particles";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import { ArtifactProps } from "@/types/artifact";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { Image as ImageIcon } from "iconsax-reactjs";
import Link from "next/link";
import { Suspense } from "react";

type ArtifactsComponentProps = {
    items: ArtifactProps[];
    pagination: PaginationProps;
};

export const Artifacts: React.FC<PageProps & { zoneId: string }> = async ({ searchParams, zoneId }) => {
    const resolveSearchParams = await searchParams;
    const search = resolveSearchParams?.search || "";
    const page = resolveSearchParams?.page || "1";

    const response = await apiRequest<ApiResponse<ArtifactsComponentProps>>(`/artifacts/filter?zone-id=${zoneId}&search=${search}&page=${page}&size=6`);
    const artifacts = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    return (
        <>
            {artifacts && artifacts.length > 0 && (
                <>
                    <section className="relative grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-x-7 lg:gap-y-10">
                        {artifacts && artifacts.map(item => (
                            <div key={item.artifactId} className="relative rounded-md border border-primary-700 flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-5">
                                <div className="absolute left-0 top-0 z-0 w-full h-full">
                                    <Suspense fallback={null}>
                                        <ParticlesComponent id={`particle-${item.artifactId}`} number={50} />
                                    </Suspense>
                                </div>
                                <div className="w-full sm:w-4/6 flex flex-col gap-3 sm:gap-4 lg:gap-6 p-4 sm:p-5 lg:p-7 relative z-10">
                                    <h4 className="text-base sm:text-lg font-bold lg:text-h4 text-primary-700 line-clamp-2">{item?.title || ""}</h4>
                                    <p className="text-sm sm:text-base lg:text-p1 text-grey-900 line-clamp-3 sm:line-clamp-4">{item?.description || ""}</p>
                                    <Link href={`/artifact/${item.artifactId}`} className="text-sm sm:text-base lg:text-p1 underline underline-offset-4 text-primary-700 hover:text-primary-800 w-fit">View Detail</Link>
                                </div>
                                <div className="w-full sm:w-2/6 h-48 sm:h-56 lg:h-full min-h-[200px] sm:min-h-[220px] lg:min-h-[250px]">
                                    <Suspense fallback={null}>
                                        <ViewArtifact src={item?.thirdDModelLink || ""} modelId={`model-${item.artifactId}`} minDistance={30} maxDistance={40} isMove={false} />
                                    </Suspense>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Pagination */}
                    <div className="grid justify-center mt-6 sm:mt-8 lg:mt-10">
                        <Pagination paging={paging} />
                    </div>
                </>
            )}

            {!artifacts || artifacts.length == 0 && (
                <EmptyData title="No artifacts found" icon={<ImageIcon size={40} className="[&>*]:stroke-grey-800" />} />
            )}
        </>
    );
}
