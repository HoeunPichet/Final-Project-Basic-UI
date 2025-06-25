export type VisitorProps = {
    visitorId: string;
    appUserRegister: {
        userId: string;
        email: string;
        role: string;
        isVerified: boolean;
        createdAt: string;
        updatedAt: string | null;
    };
    fullName: string;
    email?: string;
    contactNumber: string | null;
    gender: string | null;
    dob: string | null;
    profileImageLink: string | null;
    createdAt: string;
    updatedAt: string | null;
    totalBookings?: number;
    totalTickets?: number;
};

export type PaginatedPayload<T> = {
    items: T[];
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    hasNextPage?: number;
    hasPreviousPage?: number;
    nextPage?: number | null;
    previousPage?: number | null;
    firstPage?: number | null;
    lastPage?: number | null;
};

export type appUserRegister = {
    userId: string;
    email: string;
    role: string;
    isVerified: boolean;
    createdAt: string;
    updatedAt: string | null;
};

export type VisitorBookingProps = {
    museumName: string;
    ticketType: string;
    bookingType?: number | null;
    bookingDate?: number | null;
};

export type VisitorStatisticProps = {
    totalTicket: number;
    compareLastMonthTicket: number;
    totalBooking: number;
    compareLastMonthBooking: number;
};
