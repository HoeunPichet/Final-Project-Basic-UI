import { ArchiveAdd, InfoCircle, TickCircle, Timer1 } from "iconsax-reactjs";
import Link from "next/link";
import { ConfirmTour } from "./confirm-tour";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { apiRequest } from "@/utils/api";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { TourProps } from "@/types/tour";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { EmptyTable } from "@/components/feature/fallback/empty-table";
import { GuideProps } from "@/types/guide";

type TourComponentProps = {
    items: TourProps[],
    pagination: PaginationProps
}

export const TourTable: React.FC<PageProps> = async ({ searchParams }) => {
    const resolveSearchParams = await searchParams;
    const page = resolveSearchParams?.page || '1';
    const show = resolveSearchParams?.show || '10';
    const search = resolveSearchParams?.search || '';
    const status = resolveSearchParams?.tab || 'ALL';

    const response = await apiRequest<ApiResponse<TourComponentProps>>(`/tours/filter?page=${page}&size=${show}&search=${search}&statusType=${status}`);
    const tours = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    const responseGuide = await apiRequest<ApiResponse<{ items: GuideProps[] }>>(`/guide/filter?page=1&size=50&statusType=AVAILABLE`);
    const guides = responseGuide?.payload?.items || [];

    return (
        <>
            <table className="mb-5">
                <thead>
                    <tr>
                        <th>NO</th>
                        <th className="text-left">VISITOR NAME</th>
                        <th>TOUR PRICE</th>
                        <th>SLOT AMOUNT</th>
                        <th>TOUR STATUS</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>
                <tbody>
                    {tours && tours.length > 0 && tours.map((item, idx) => (
                        <tr key={item.tourId}>
                            <td className="text-center">{((paging?.currentPage || 1) - 1) * (paging?.pageSize || 0) + (idx + 1)}</td>
                            <td className="inline-flex h-14 py-1 items-center gap-2">
                                <div className="w-8 h-8">
                                    <SmartImage
                                        src={item?.visitor?.profileImageLink || ""}
                                        fallbackSrc="/profile/default.jpg"
                                        className="w-full h-full rounded-full object-cover border-2 border-grey-100"
                                        width={25}
                                        height={25}
                                        alt={item?.visitor?.fullName || ""}
                                    />
                                </div>
                                <span className="text-p1">{item?.visitor?.fullName || ""}</span>
                            </td>
                            <td className="text-center">${(item?.tourPrice || 0).toFixed(2)}</td>
                            <td className="text-center">{item?.slotAmount || 0}</td>
                            <td className="text-center h-14 py-1">
                                {item.status == "REQUEST" && (
                                    <div className="flex items-center gap-2 w-25 mx-auto rounded-full px-3 py-1.5 bg-light-blue">
                                        <ArchiveAdd size={20} className="[&>*]:stroke-blue" />
                                        <span className="text-p3 text-blue">Request</span>
                                    </div>
                                )}
                                {item.status == "PENDING" && (
                                    <div className="flex items-center gap-2 w-25 mx-auto rounded-full px-3 py-1.5 bg-yellow/25">
                                        <Timer1 size={20} className="[&>*]:stroke-yellow" />
                                        <span className="text-p3 text-yellow">Unpaid</span>
                                    </div>
                                )}
                                {item.status == "PAID" && (
                                    <div className="flex items-center gap-2 w-25 mx-auto rounded-full px-3 py-1.5 bg-light-green">
                                        <TickCircle size={20} className="[&>*]:stroke-green" />
                                        <span className="text-p3 text-green">Paid</span>
                                    </div>
                                )}
                            </td>
                            <td className="text-center">
                                <div className="flex h-full gap-1 items-center justify-center">
                                    {item.status == "REQUEST" &&
                                        <ConfirmTour tourId={item?.tourId || ""} guide={guides} />
                                    }
                                    <Link href={`/museum-owner/tour/${item.tourId}`} className="flex w-fit">
                                        <InfoCircle size={24} className="[&>*]:stroke-primary-700" />
                                    </Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {(!tours || tours.length == 0) && <EmptyTable colspan={6} />}
                </tbody>
            </table>
            <div className="flex w-full justify-between items-center gap-5 border-t border-grey-100 pt-5">
                <Pagination paging={paging} />
                <Showing />
            </div>
        </>
    );
}
