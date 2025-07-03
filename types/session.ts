export type SessionResponse = {
    success?: boolean;
    message?: string;
    payload?: {
        token?: string;
        user?: {
            visitorId?: string;
            museumId?: string;
            appUserRegister?: {
                userId?: string;
                email?: string;
                role?: string;
                isVerified?: boolean;
            };
            fullName?: string;
            name?: string;
            contactNumber?: string | null;
            gender?: string | null;
            dob?: string | null;
            profileImageLink?: string;
            createdAt?: string;
            updatedAt?: string | null;
            role: string;
        };
    };
    isApproved: string;
    status?: string;
    timestamp?: string;
    id?: string;
    name?: string;
    image?: string;
    museumId?: string;
    appUserRegister?: {
        userId?: string;
        email?: string;
        role?: string;
        isVerified?: boolean;
    };
};
