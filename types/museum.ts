export type MuseumCategoryProps = {
    museumCategoryId?: string; // UUID format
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
    landscapeLink?: string | null;
    description?: string;
    isApproved?: boolean;
    schedule?: []; // Assuming it's an array, content type not specified
    createdAt?: string; // ISO date-time string
    updatedAt?: string | null;
};
