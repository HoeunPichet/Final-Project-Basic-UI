import BookingHistory from '@/components/feature/card/booking-history';
import { EmptyData } from '@/components/feature/fallback/empty-data';
import Pagination from '@/components/feature/lib/pagination';
import { Button } from '@/components/ui/button';
import { DatePickerWithRange } from '@/components/ui/date-range-picker';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ApiResponse, PaginationProps } from '@/types/response';
import { apiRequest } from '@/utils/api';
import { SearchNormal } from 'iconsax-reactjs';
import React from 'react'

interface SearchProps {
    searchParams: Promise<{
        page?: string;
        search?: string;
    }>;
}

export type BookingHistoryProps = {
   bookingId: string;
    museum: { 
        name: string;
        bannerLink:string;
        description?: string;
    }
    ticketStatus:string;
    bookingType:string;
    ticketPrice: string;

}
type BookingHistoryComponentProps = {
    items: BookingHistoryProps[];
    pagination: PaginationProps;
}


export default async function BookingHistorydPage({ searchParams }: SearchProps) {
    const resolveSearchParams = await searchParams;
        const page = resolveSearchParams?.page || '1';
        const search = resolveSearchParams?.search || ''; // Fixed: should be 'search' not 'size'
        
        const response = await apiRequest<ApiResponse<BookingHistoryComponentProps>>(
            `/bookings?page=${page}&search=${search}`
        );
        
        console.log("response", response); // Fixed typo
        
        const bookingHistory : BookingHistoryProps[] = response?.payload?.items ?? [];
        const paging = response?.payload?.pagination;

    return (
        <>
            <h1 className="text-s1 text-grey-900 border-b-1 border-b-grey-100 pb-5 mb-6">Booking History</h1>
                {/* Section date range picker */}
                <div className="flex justify-end mb-6">
                    <DatePickerWithRange className='max-w-90 w-full '/>
                </div>
                {/* Section search and filter */}
                <div className="flex items-center justify-between lg:flex-row gap-5 mb-6">
                    <div className="relative w-full max-w-90">
                        <Input placeholder="Seach by title..." />
                        <div className="absolute top-0 right-0">
                            <Button type="submit">
                                <SearchNormal size={19} />
                            </Button>
                        </div>
                    </div>
                    <div className="max-w-90 w-full flex flex-col gap-2">
                        <Select name="category">
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="All Booking Types" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="2">Tour</SelectItem>
                                <SelectItem value="3">Individual</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                {/* Booking History */}
                <BookingHistory items={bookingHistory} />
                  <div className="grid justify-center">
                {bookingHistory.length > 0 ? (
                    <Pagination paging={paging} scroll={false} />
                ) : bookingHistory.length === 0 ? (
                    <div className="text-center py-8">
                        <EmptyData description='Not found Favorite Museum'/>
                    </div>
                ) : null}
            </div>
        </>
    )
}
