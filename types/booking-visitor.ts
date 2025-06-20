export type TicketType = 'Local' | 'Foreigner';
export type TabType = 'Individual' | 'Tour';
export type QuantityAction = 'increment' | 'decrement';

export interface TicketPrices {
    Local: number;
    Foreigner: number;
}

export interface BookingState {
    ticketType: TicketType;
    quantity: number;
    activeTab: TabType;
    museumId?: number | string;
}

export interface MuseumData {
    id: number | string;
    name: string;
    // Add other museum-specific properties as needed
    description?: string;
    location?: string;
    openingHours?: string;
}

export interface BookingTicketProps {
    museumId: number | string;
    onClose?: () => void;
}

export interface BookingTicketClientProps extends BookingTicketProps {
    ticketPrices: TicketPrices;
    museumData: MuseumData;
}