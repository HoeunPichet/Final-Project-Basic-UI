import React from "react";
import { Button } from "@/components/ui/button";
import { CloseCircle, TickCircle } from "iconsax-reactjs";
import { EditGuide } from "./edit-guide";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { GuideProps } from "@/types/guide";
import { formatPhoneNumber } from "@/utils/format";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { EmptyTable } from "@/components/feature/fallback/empty-table";

type GuideComponentProps = {
    items: GuideProps[],
    pagination: PaginationProps
}

export const GuideData: React.FC<PageProps> = async ({ searchParams }) => {
    const resolveSearchParams = await searchParams;
    const page = resolveSearchParams?.page || '1';
    const show = resolveSearchParams?.show || '10';
    const search = resolveSearchParams?.search || '';
    const status = resolveSearchParams?.status || 'ALL';

    const response = await apiRequest<ApiResponse<GuideComponentProps>>(`/guide/filter?page=${page}&size=${show}&search=${search}&statusType=${status}`);
    const guides = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    return (
        <section className="grid gap-7 w-full">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th className="text-left">NAME</th>
                        <th>CONTACT NUMBER</th>
                        <th className="text-left">STATUS</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>
                <tbody>
                    {guides.map((guide, idx) => (
                        <tr key={guide.guideId}>
                            <td className="text-center">{idx + 1}</td>
                            <td className="text-p1">{guide.guideName}</td>
                            <td className="text-center">{formatPhoneNumber(guide.contactNumber || "") || "N/A"}</td>
                            <td className="py-1">
                                <Button
                                    size="sm"
                                    className={`cursor-default ${guide.isAvailable
                                        ? "bg-emerald-100 hover:bg-emerald-100"
                                        : "bg-primary-50 hover:bg-primary-50"
                                        }`}
                                >
                                    {guide.isAvailable ? (
                                        <>
                                            <TickCircle size={24} color="green" variant="Bold" />
                                            <span className="text-p1 text-green">Available</span>
                                        </>
                                    ) : (
                                        <>
                                            <CloseCircle size={24} color="var(--color-primary-700)" variant="Bold" />
                                            <span className="text-p1 text-primary-700">Unavailable</span>
                                        </>
                                    )}
                                </Button>
                            </td>
                            <td className="text-center">
                                <EditGuide data={guide} />
                            </td>
                        </tr>
                    ))}
                    {!guides || guides.length == 0 &&
                        <EmptyTable colspan={5} />
                    }
                </tbody>
            </table>
            <div className="flex items-center justify-between">
                <div className="flex w-full justify-between items-center gap-5">
                    <Pagination paging={paging} />
                    <Showing />
                </div>
            </div>
        </section>
    );
}
