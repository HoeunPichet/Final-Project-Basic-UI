"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { toast } from "sonner";
// Define the type for the login parameters
interface MessageParams {
    museumEmail: string;
    museumName: string;
    message: string;
}

export const sendMessageAction = async ({
    museumEmail,
    museumName,
    message,
}: MessageParams) => {
    try {
        if (!museumEmail || !museumName || !message) {
            toast.error("museumEmail and museumName and  are required");
        }

        const response = await apiRequest<ApiResponse<null>>(
            `/museums/admin/message?museumEmail=${museumEmail}&museumName=${museumName}&message=${message}`,
            {
                method: "POST",
            }
        );
        return response;
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Tickets update failed"
        );
    }
};