export type MuseumCategoryProps = {
    museumCategoryId?: string;
    name?: string;
};

export type ReviewStatsProps = {
    averageRating?: number;
    totalReviews?: number;
    fiveStars?: number;
    fourStars?: number;
    threeStars?: number;
    twoStars?: number;
    oneStar?: number;
    fiveStarPercentage?: number;
    fourStarPercentage?: number;
    threeStarPercentage?: number;
    twoStarPercentage?: number;
    oneStarPercentage?: number;
};

export type MuseumArtifactProps = {
    artifactId?: string;
    zoneId?: string;
    title?: string;
    description?: string;
    thirdDModelLink?: string;
    createdAt?: string;
    updatedAt?: string;
    deleted?: boolean;
};

export type MuseumDetailProps = {
    museumId?: string; // UUID format
    museumCategory?: MuseumCategoryProps;
    review?: ReviewStatsProps;
    name?: string;
    address?: string;
    contactNumber?: string | null;
    lat?: number;
    lng?: number;
    logoLink?: string | null;
    bannerLink?: string | null;
    landscapeLink?: {
        images: [];
    };
    description?: string;
    museumArtifact?: MuseumArtifactProps;
    isApproved?: boolean;
    schedule?: []; // Assuming it's an array, content type not specified
    createdAt?: string; // ISO date-time string
    updatedAt?: string | null;
};

// Type for the museum payload structure from API
export type MuseumPayload = {
    items: Museum[];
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


// Museum type for MuseumCard, merging MuseumDetailProps with API response fields
export type Museum = {
    museumId?: string;
    museumCategory?: MuseumCategoryProps;
    review?: ReviewStatsProps;
    name?: string;
    address?: string;
    contactNumber?: string | null;
    lat?: number;
    lng?: number;
    logoLink?: string | null;
    bannerLink?: string | null;
    landscapeLink?: {
        images: string[];
    };
    description?: string;
    museumArtifact?: MuseumArtifactProps;
    isApproved?: boolean;
    schedule?: any[];
    createdAt?: string;
    updatedAt?: string | null;
    // Fields from API response
    appUserRegister?: {
        userId: string;
        email: string;
        role: string;
        isVerified: boolean;
        createdAt: string;
        updatedAt: string | null;
    };
    isFavorite?: boolean;
    // Add status for MuseumCard compatibility
    status?: string;
};
