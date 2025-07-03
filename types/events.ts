export type EventProps = {
    eventId: string;
    title: string;
    subTitle: string;
    content: string;
    startDate: string;
    endDate: string;
    status?: string;
    curator?: string | undefined;
    accessibilityNote?: string | undefined;
    imageLinks: { images: string[] };
    museum?: {
        name?: string;
    };
};

export type CreateEventProps = {
    title: string;
    subTitle: string;
    startDate: string;
    endDate: string;
    content: string;
    curator?: string | undefined;
    accessibilityNote?: string | undefined;
};
