"use server";

import { CreateEventProps } from "@/types/events";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { addOneDay } from "@/utils/format";

type CreateEventComponentProps = {
    data: CreateEventProps;
    imageLinks: { images: (string | undefined)[] };
};

type UpdateEventComponentProps = {
    eventId: string | undefined;
    data: CreateEventProps;
    imageLinks: { images: (string | undefined)[] };
};

export const createEvent = async ({
    data,
    imageLinks,
}: CreateEventComponentProps) => {
    const response = await apiRequest<ApiResponse<null>>(`/events`, {
        method: "POST",
        body: {
            title: data?.title || "",
            subTitle: data?.subTitle || "",
            content: data?.content || "",
            startDate: addOneDay(data?.startDate) || "",
            endDate: addOneDay(data?.endDate) || "",
            curator: data?.curator || "",
            accessibilityNote: data?.accessibilityNote || "",
            imageLinks: imageLinks,
        },
    });

    return response;
};

export const updateEvent = async ({
    eventId,
    data,
    imageLinks,
}: UpdateEventComponentProps) => {
    const response = await apiRequest<ApiResponse<null>>(`/events/${eventId}`, {
        method: "PUT",
        body: {
            title: data?.title || "",
            subTitle: data?.subTitle || "",
            content: data?.content || "",
            startDate: addOneDay(data?.startDate) || "",
            endDate: addOneDay(data?.endDate) || "",
            curator: data?.curator || "",
            accessibilityNote: data?.accessibilityNote || "",
            imageLinks: imageLinks,
        },
    });

    return response;
};

export const deleteEvent = async (id: string | number) => {
    const response = await apiRequest<ApiResponse<null>>(`/events/${id}`, {
        method: "DELETE",
    });

    return response;
};
