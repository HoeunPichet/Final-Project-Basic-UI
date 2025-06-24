import { Call, Clock, TickCircle, Timer1 } from "iconsax-reactjs";
import Link from "next/link";
import { MuseumDetailProps } from "@/types/museum";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { EmptyData } from "@/components/feature/fallback/empty-data";
import { formatDate, formatPhoneNumber } from "@/utils/format";
import { apiRequest } from "@/utils/api";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { MuseumTabbar } from "./museum-tabbar";
import { SearchTable } from "@/components/feature/input/search-table";
import { CategoryMuseum } from "./category-museum";

type MuseumComponentProps = {
    items: MuseumDetailProps[];
    pagination: PaginationProps;
};

type CountMuseumProps = {
    totalMuseums: number;
    totalRequest: number;
    totalApprove: number;
}

export const MuseumInfo: React.FC<PageProps> = async ({ searchParams }) => {
    // Resolve search params
    const resolveSearchParams = await searchParams;
    const tab = (resolveSearchParams?.tab as string) || "ALL";
    const page = (resolveSearchParams?.page as string) || "1";
    const search = (resolveSearchParams?.search as string) || "";
    const show = (resolveSearchParams?.show as string) || "10";
    const category = (resolveSearchParams?.category as string) || "";

    const responseMuseum = await apiRequest<ApiResponse<MuseumComponentProps>>(`/museums/filter?page=${page}&size=${show}&museumCategoryId=${category}&search=${search}&museumSort=popular&status=${tab}`);
    const responseAmount = await apiRequest<ApiResponse<CountMuseumProps>>(`/museums/count`);

    const museum = responseMuseum?.payload?.items || [];
    const paging = responseMuseum?.payload?.pagination;

    const tabCounts = {
        all: responseAmount?.payload?.totalMuseums || 0,
        approve: responseAmount?.payload?.totalApprove || 0,
        request: responseAmount?.payload?.totalRequest || 0
    }

    return (
        <>
            <MuseumTabbar tabCounts={tabCounts} />
            <div className="flex w-full justify-between gap-5 mt-7">
                <div className="w-64">
                    <CategoryMuseum />
                </div>
                <SearchTable />
            </div>
            <div className="grid grid-cols-2 w-full gap-5 mt-7">
                {museum.length > 0 ? (
                    museum.map((item) => (
                        <Link
                            key={item.museumId}
                            href={`/admin/museum/${item.museumId}`}
                            className="w-full rounded-md border border-grey-100 flex gap-5 p-5 items-start"
                        >
                            <div className="w-45 h-52 shrink-0">
                                <SmartImage
                                    src={item?.bannerLink || ""}
                                    className="!bg-grey-50 rounded-md w-full h-full object-cover"
                                    width={180}
                                    height={200}
                                    alt={item.name || ""}
                                />
                            </div>
                            <div className="grow-1 grid gap-3">
                                <h6 className="text-s1 text-grey-900 line-clamp-1">
                                    {item.name || ""}
                                </h6>
                                <p className="text-p1 h-13 text-grey-800 line-clamp-2">
                                    {item.description || ""}
                                </p>
                                <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                                <div className="flex gap-2 w-full">
                                    <Clock
                                        size={18}
                                        className="[&>*]:stroke-primary-700 shrink-0"
                                    />
                                    <dl className="flex gap-2">
                                        <dt className="text-p4 text-grey-900">
                                            Created Date:
                                        </dt>
                                        <dd className="text-p4 text-primary-700">
                                            {formatDate(item?.createdAt || "")}
                                        </dd>
                                    </dl>
                                </div>
                                <div className="flex gap-2 w-full">
                                    <Call
                                        size={18}
                                        className="[&>*]:stroke-primary-700 shrink-0"
                                    />
                                    <dl className="flex gap-2">
                                        <dt className="text-p4 text-grey-900">
                                            Tel:
                                        </dt>
                                        <dd className="text-p4 text-primary-700">
                                            <span>(+855) </span>
                                            <span className="text-grey-900">
                                                {formatPhoneNumber(
                                                    item.contactNumber || ""
                                                )}
                                            </span>
                                        </dd>
                                    </dl>
                                </div>
                                <div className="flex w-full justify-end">
                                    {item.isApproved && (
                                        <div className="flex items-center gap-2 rounded-md px-3 py-1.5 bg-light-green">
                                            <TickCircle
                                                size={20}
                                                className="[&>*]:fill-green [&>*]:stroke-white"
                                            />
                                            <span className="text-p3 text-grey-900">
                                                Approved
                                            </span>
                                        </div>
                                    )}
                                    {!item.isApproved && (
                                        <div className="flex items-center gap-2 rounded-md px-3 py-1.5 bg-yellow/30">
                                            <Timer1
                                                size={20}
                                                className="[&>*]:stroke-yellow"
                                            />
                                            <span className="text-p3 text-grey-900">
                                                Pending
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="col-span-full">
                        <EmptyData />
                    </div>
                )}
            </div>
            <div className="flex w-full justify-between items-center gap-5 pt-7">
                <Pagination paging={paging} />
                <Showing />
            </div>
        </>
    );
};
