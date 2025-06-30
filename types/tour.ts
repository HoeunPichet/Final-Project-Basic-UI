import { GuideProps } from "./guide";

export type TourProps = {
    tourId?: string;
    guides?: { guide: GuideProps }[];
    visitor?: {
        visitorId?: string;
        appUserRegister?: {
            userId?: string;
            email?: string;
            role?: string;
            isVerified?: true;
            createdAt?: string;
            updatedAt?: string;
        };
        fullName?: string;
        contactNumber?: string;
        gender?: string;
        dob?: string;
        profileImageLink?: string;
        createdAt?: string;
        updatedAt?: string;
    };
    slotAmount?: number;
    bookingId?: string;
    museumName?: string;
    museumContactNumber?: string;
    bookingType?: string;
    museumEmail?: string;
    bookingDate?: string;
    expiryDate?: string;
    ticketStatus?: string;
    tourPrice?: number;
    status?: string;
    createdAt?: string;
    updatedAt?: string;
};
