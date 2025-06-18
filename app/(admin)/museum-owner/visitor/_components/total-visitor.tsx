import { VisitorChart } from "./visitor-chart";
import { Profile2User } from "iconsax-reactjs";
import { SearchTable } from "@/components/feature/input/search-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import Image from "next/image";
import {apiRequest} from "@/utils/api";
import {ApiResponse, PageProps, PaginationProps} from "@/types/response";

type VisitorProps = {
    visitorId: string;
    "appUserRegister": {
        "userId": string;
        "email": string;
    };
    "fullName": string;
    "contactNumber": string;
    "gender": string;
    "profileImageLink": string;
};

type VisitorComponentProps = {
    items: VisitorProps[];
    pagination: PaginationProps;
};

export const TotalVisitor: React.FC<PageProps> = async ({ searchParams }) => {

    const fallbackImage = "/images/placeholder.svg";

    const resolvedParams = await searchParams;
    const page = resolvedParams?.page || 1;
    const size = resolvedParams?.size || 1;
    const searchQuery = resolvedParams?.search || "";

    console.log("page:", page);
    console.log("size:", size);
    console.log("searchQuery:", searchQuery);

    const responseVisitors = await apiRequest<ApiResponse<VisitorComponentProps>>(
        `/visitors/museum/filter?search=${searchQuery}&page=${page}&size=${size}`
    );

    console.log("visitors: ", responseVisitors);

    const visitors = responseVisitors?.payload?.items;
    const paging = responseVisitors?.payload?.pagination;

    return (
        <>
            <VisitorChart />
            <div className="mb-5 flex items-center justify-between mt-7">
                <div className="flex gap-2">
                    <Profile2User
                        size={20}
                        className="[&>*]:stroke-primary-700"
                    />
                    <h6 className="text-s2 text-grey-900">Visitor</h6>
                </div>
                <SearchTable />
            </div>
            <table>
                <thead>
                    <tr>
                        <th className="text-left">NO</th>
                        <th className="text-left">VISITOR NAME</th>
                        <th>EMAIL</th>
                        <th>GENDER</th>
                        <th>CONTACT NUMBER</th>
                    </tr>
                </thead>
                <tbody>

                    {visitors?.map((visitor, index) => (
                        <tr key={visitor.visitorId}>
                            <td>
                                {((+page - 1) * +size) + index + 1}
                            </td>
                            <td className="inline-flex h-full items-center gap-2">
                                <Image
                                    src={visitor.profileImageLink || fallbackImage}
                                    className="w-8 h-8 rounded-full object-cover border-2 border-grey-100"
                                    width={25}
                                    height={25}
                                    alt="Profile Picture"
                                />
                                <span className="text-p1">{visitor.fullName}</span>
                            </td>
                            <td className="text-center">
                                {visitor.appUserRegister.email}
                            </td>
                            <td className="text-center">{visitor.gender || "Prefer not to say"}</td>
                            <td className="text-center">{visitor.contactNumber || "0** *** ***"}</td>
                        </tr>
                    ))}

                </tbody>
            </table>
            <div className="flex w-full justify-between items-center gap-5 pt-5 border-t border-grey-100">
                <Pagination paging={paging} scroll={false} />
                <Showing />
            </div>
        </>
    );
}
