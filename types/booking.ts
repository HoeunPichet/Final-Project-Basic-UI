// Updated types - Fix the prop structure
export type BookingHistoryDetailsProps = {
    bookingId: string;
    bookingType: string;
    bookingDate: string;
    createAt: string;
    museum: {
        name?: string;
        bannerLink?: string;
        description?: string;
    }
    ticketType?: string;
    ticketPrice?: string | "0"; 
    ticketStatus?: string;
    slotAmount?: string;
    qrCode?: string;
}

// This should be the component props type, not the API response type
export type BookingDetailsComponentProps = {
    bookingData?: BookingHistoryDetailsProps;
}

// This is your API response type
export type BookingDetailsResponseProps = {
    payload?: BookingHistoryDetailsProps;
}