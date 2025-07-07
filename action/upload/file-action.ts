"use server";

import { FileProps } from "@/types/file";
import { ApiResponse, ErrorResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

type FileComponentProps = {
    file: File | undefined;
    type: "LOGO" | "IMAGE" | "ARTIFACT3D";
};

export const uploadFile = async ({ file, type }: FileComponentProps) => {
    try {
        if (!file) {
            throw new Error("No file provided");
        }

        const formData = new FormData();
        if (file) formData.append("file", file);

        // Use the correct endpoint from your API documentation
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/file/upload?bucketType=${type}`,
            {
                method: "POST",
                body: formData,
            }
        );

        const data: ApiResponse<FileProps> = await response.json();
        return data;
    } catch (err) {
        // Handle errors consistently
        const errorMessage =
            err instanceof Error ? err.message : "An unexpected error occurred";

        // Return a typed error response
        const errorResponse: ErrorResponse = {
            status: 500,
            message: errorMessage,
        };
        return errorResponse as unknown as ApiResponse<FileProps>; // Cast to satisfy return type
    }
};

export const deleteFile = async (fileName: string) => {
    const name = removeFileUrl(fileName);
    const response = await apiRequest<ApiResponse<null>>(
        `/file/delete/{fileName}?fileName=${name}`,
        {
            method: "DELETE",
        }
    );

    return response;
};

const removeFileUrl = (fileName: string): string => {
    return fileName.replace(
        `${process.env.NEXT_PUBLIC_API_URL}/file/view/`,
        ""
    );
};

// Upload With R2 Cloudfare
export const uploadArtifact = async ({ file }: { file: File | undefined }) => {
    if (!file) throw new Error("No file provided");

    const formData = new FormData();
    formData.append("file", file);

    // Dynamically determine the base URL
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/upload`, {
        method: "POST",
        body: formData,
    });

    const data = await response.json();

    return data;
};
