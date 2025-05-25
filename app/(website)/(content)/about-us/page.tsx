import BookingHistory from "@/components/feature/card/booking-history";
import FavoriteMuseum from "@/components/feature/card/favorite-museum";
import { JSX } from "react";

export default function AboutUsPage(): JSX.Element {
// Mock data for favorite museums
     const mockFavoriteMuseums =  [
    {
        id: 1,
        name: "National Museum",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        address: "Street 13, Sangkat Chey Chumneas, Khan Daun Penh",
        openHour: "Tue - Sun (9AM - 6PM)",
        isFavorite: true,
        email: "info@nmc.gov.kh"
    },
    {
        id: 2,
        name: "Royal Palace Museum",
        image: "https://images.unsplash.com/photo-1542401886-65d6c61db217?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        address: "Sothearos Blvd, Phnom Penh, Cambodia",
        openHour: "Daily (8AM - 5PM)",
        isFavorite: true,
        email: "info@royalpalace.gov.kh"
    },
    {
        id: 3,
        name: "Tuol Sleng Genocide Museum",
        image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        address: "Street 113, Phnom Penh, Cambodia",
        openHour: "Daily (8AM - 5PM)",
        isFavorite: false,
        email: "info@tuolslengmuseum.gov.kh"
    },
    {
        id: 4,
        name: "Cambodian Cultural Village",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        address: "Siem Reap, Cambodia",
        openHour: "Daily (8AM - 6PM)",
        isFavorite: true,
        email: "info@culturalvillage.com"
    }
];
//Mork data for booking history
    const mockBookingHistory = [
        {
            id: 1,
            museumName: "National Museum",
            description: "The National Museum of Cambodia is Cambodia’s largest museum of cultural history and is the country's leading historical and archaeological museum. It is located in Chey Chumneas, Phnom Penh.",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            ticketPrice: 10.00,
            ticketStatus: "Visited",
            bookingType: "Individual"
        }
    ];
    return (
        <>
        <p>About us</p>
        <div className="flex flex-col gap-10">
        <FavoriteMuseum items={mockFavoriteMuseums}/>
        <BookingHistory  items={mockBookingHistory} />
        </div>
        </>
    );
}
