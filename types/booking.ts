// Updated types - Fix the prop structure
export type BookingHistoryDetailsProps = {
    bookingId?: string;
    bookingType?: string;
    bookingDate?: string;
    createAt?: string;
    museumName?: string | "";
    qrCodeData?: {
        base64Image?: string;
        dataUrl?: string;
    };
    errors?: {
        message?: string;
        bookingDateReasonable?: string;
        slotAmount?: string;
        bookingDate?: string;
    },
    ticketType?: string;
    ticketPrice?: string | "0";
    ticketStatus?: string;
    slotAmount?: string;
    qrCode?: string;
    totalPrice?: string;
};

export type ValidationBookingProps = {
    type?: string,
    title?: string,
    status?: string,
    detail?: string,
    errors: {
        message: string;
        bookingDateReasonable: string;
        slotAmount: string;
        bookingDate: string;
    },
    success: boolean,
    message: string,
    timestamp: string;
}
// This should be the component props type, not the API response type
export type BookingDetailsComponentProps = {
    bookingData?: BookingHistoryDetailsProps;
};

// This is your API response type
export type BookingDetailsResponseProps = {
    payload?: BookingHistoryDetailsProps;
};

export type TopVisitor = {
    items: TopVisitorTotalTicektAdminProps[];
    pagination: Pagination;
};

export type TopVisitorTotalTicektAdminProps = {
    visitorId: string;
    fullName: string;
    profileImageLink: string;
    email: string;
    totalBookings: number;
    totalTickets: number;
};

export type Pagination = {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    hasNextPage: number;
    hasPreviousPage: number;
    nextPage: number | null;
    previousPage: number | null;
    firstPage: number;
    lastPage: number;
};

export type BookingAnalyticProps = {
    localVisitors?: {
        bookingDate?: string;
        countVisitors?: number;
    };
    foreignerVisitors?: {
        bookingDate?: string;
        countVisitors?: number;
    };
    tourVisitors?: {
        bookingDate?: string;
        countVisitors?: number;
    };
    totalLocals?: number;
    totalForeigners?: number;
    totalTours?: number;
    totalIndividuals?: number;
};
