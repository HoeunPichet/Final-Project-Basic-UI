export type ZoneProps = {
    zoneId?: string;
    museumId?: string;
    zoneCategoryId?: string;
    zoneCategoryName?: string;
    zoneName?: string;
    description?: string;
    pictureLink?: string;
    videoLink?: string;
    countArtifact?: number;
    createdAt?: string;
    updatedAt?: string;
};

export type ZoneCategoryProps = {
    zoneCategoryId: string;
    name: string;
};

export type AddZoneProps = {
    name?: string;
    categoryId?: string;
    pictureLink?: File[] | undefined;
    videoLink?: string | undefined;
    description?: string | undefined;
    artifacts?: {
        title?: string | undefined;
        description?: string | undefined;
        thirdDModelLink?: string | undefined;
    }[];
};

export type UpdateZoneProps = {
    name?: string;
    categoryId?: string;
    pictureLink?: File[] | undefined;
    videoLink?: string | undefined;
    description?: string | undefined;
};

export type AddArtifactProps = {
    title?: string;
    description?: string | null;
    thirdDModelLink?: string | null;
};


export type ArtifactZoneProps = {
    zones?: number;
    artifacts?: number;
};