import { EditArtifacts } from "./edit-artifact"
import { DeleteArtifact } from "./delete-artifact"
import { apiRequest } from "@/utils/api";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { ArtifactProps } from "@/types/artifact";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { EmptyData } from "@/components/feature/fallback/empty-data";
import { Image as ImageIcon } from "iconsax-reactjs";

type ArtifactsComponentProps = {
    items: ArtifactProps[];
    pagination: PaginationProps;
};

export const ArtifactZone: React.FC<PageProps & { zoneId: string }> = async ({ searchParams, zoneId }) => {
    const resolveSearchParams = await searchParams;
    const search = resolveSearchParams?.search || "";
    const page = resolveSearchParams?.page || "1";
    const show = resolveSearchParams?.show || "10";

    const response = await apiRequest<ApiResponse<ArtifactsComponentProps>>(`/artifacts/filter?zone-id=${zoneId}&search=${search}&page=${page}&size=${show}`);
    const artifacts = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    return (
        <>
            {
                artifacts.map((artifact) => (
                    <section key={artifact.artifactId} className="flex gap-5">
                        <div className="flex border-1 border-grey-400 gap-15 p-4 rounded-md">
                            <div className="">
                                <h1 className="text-s2 text-grey-900 mb-2">
                                    {artifact?.title || ""}
                                </h1>
                                <p className="text-gray-700 text-p1 shrink-0 text-justify">
                                    {artifact.description}
                                </p>
                            </div>
                            <div className="bg-[#F4F6F8] rounded-lg flex justify-center">
                                <div className="w-40 h-40 shrink-0">
                                    <ViewArtifact src={artifact?.thirdDModelLink || ""} maxDistance={35} isMove={false} />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            {/* Delete Button with props */}
                            <DeleteArtifact
                                artifactId={artifact.artifactId}
                            />
                            <EditArtifacts artifact={artifact} />
                        </div>
                    </section>
                ))
            }

            {!artifacts || artifacts.length == 0 && (
                <EmptyData title="No artifacts found" description="You can add more artifacts as you want" icon={<ImageIcon size={40} className="[&>*]:stroke-grey-800" />} />
            )}

            <div className="flex items-center justify-between">
                <div className="flex w-full justify-between items-center gap-5">
                    <Pagination paging={paging} />
                    <Showing />
                </div>
            </div>
        </>
    )
}
