"use client"

import {
    Pagination as Page,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious
} from "@/components/ui/pagination";
import { PaginationProps } from "@/types/response";
import { usePathname, useSearchParams } from "next/navigation";

const defaultPagination = {
    totalItems: 50,
    totalPages: 10,
    currentPage: 1,
    pageSize: 5,
    hasNextPage: 0,
    hasPreviousPage: 0,
    nextPage: null,
    previousPage: 2,
    firstPage: 1,
    lastPage: 1
};

const Pagination: React.FC<{ paging?: PaginationProps | undefined, scroll?: boolean }> = ({ paging = defaultPagination, scroll = true }) => {
    const { currentPage, totalPages } = paging;

    const pathname = usePathname();
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    params.set("page", "");

    const fullUrl = `${pathname}?${params.toString()}`;

    // Generate page numbers to display
    const generatePageNumbers = () => {
        const pages = [];

        if (typeof totalPages == "number") {
            if (totalPages <= 5) {
                // Show all pages if total pages <= 5
                for (let i = 1; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                if (typeof currentPage == "number") {
                    // Show smart pagination with ellipsis
                    if (currentPage <= 3) {
                        // Show first 3 pages, ellipsis, last page
                        pages.push(1, 2, 3, '...', totalPages);
                    } else if (currentPage >= totalPages - 2) {
                        // Show first page, ellipsis, last 3 pages
                        pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
                    } else {
                        // Show first page, ellipsis, current-1, current, current+1, ellipsis, last page
                        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
                    }
                }
            }
        }

        return pages;
    };

    const pageNumbers = generatePageNumbers();

    return (
        <>
            {totalPages > 0 && (
                <div className="flex w-fit items-center">
                    <Page>
                        <PaginationContent>
                            {/* Previous Button */}
                            <PaginationItem>
                                <PaginationPrevious href={fullUrl + paging.previousPage} scroll={scroll} className={`${paging.hasPreviousPage ? "" : "opacity-50 pointer-events-none"}`} />
                            </PaginationItem>

                            {/* Page Numbers */}
                            {pageNumbers.map((page, index) => (
                                <PaginationItem key={index}>
                                    {page === '...' ? (
                                        <PaginationEllipsis />
                                    ) : (
                                        <PaginationLink
                                            href={fullUrl + page}
                                            isActive={page === paging.currentPage}
                                            className={`${page === paging.currentPage ? "pointer-events-none" : ""} `}
                                            scroll={scroll}
                                        >
                                            {page}
                                        </PaginationLink>
                                    )}
                                </PaginationItem>
                            ))}

                            {/* Next Button */}
                            <PaginationItem>
                                <PaginationNext href={fullUrl + paging.nextPage} scroll={scroll} className={`${paging.hasNextPage ? "" : "opacity-50 pointer-events-none"} `} />
                            </PaginationItem>
                        </PaginationContent>
                    </Page>
                </div>
            )}
        </>
    );
};

export default Pagination;
