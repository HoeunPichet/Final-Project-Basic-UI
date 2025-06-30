"use server";

import { AddArtifactProps, AddZoneProps, UpdateZoneProps } from "@/types/zone";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

// Add Zone
export const addZone = async (data: AddZoneProps, uploadImage: string) => {
    const response = await apiRequest<ApiResponse<null>>(`/zones`, {
        method: "POST",
        body: {
            name: data?.name || "",
            categoryId: data?.categoryId || "",
            videoLink: data?.videoLink || "",
            description: data?.description || "",
            pictureLink: uploadImage || "",
            artifacts: data.artifacts,
        },
    });

    return response;
};

// Update Zone Information
export const updateZoneInformation = async (
    zoneId: string,
    data: UpdateZoneProps,
    uploadImage: string
) => {
    const response = await apiRequest<ApiResponse<null>>(`/zones/${zoneId}`, {
        method: "PUT",
        body: {
            name: data?.name || "",
            categoryId: data?.categoryId || "",
            videoLink: data?.videoLink || "",
            description: data?.description || "",
            pictureLink: uploadImage || "",
        },
    });

    return response;
};

// Delete Zone
export const deleteZone = async (zoneId: string) => {
    const response = await apiRequest<ApiResponse<null>>(`/zones/${zoneId}`, {
        method: "PATCH",
    });

    return response;
};

// Create artifact into zone
export const addArtifact = async (
    zoneId: string,
    data: AddArtifactProps,
    uploadImage: string
) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/artifacts/${zoneId}`,
        {
            method: "POST",
            body: {
                title: data?.title || "",
                description: data?.description || "",
                thirdDModelLink: uploadImage || "",
            },
        }
    );

    return response;
};

// Update artifact into zone
export const updateArtifact = async (
    artifactId: string,
    data: AddArtifactProps,
    uploadImage: string
) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/artifacts/${artifactId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: {
                title: data?.title || "",
                description: data?.description || "",
                thirdDModelLink: uploadImage || "",
            },
        }
    );

    return response;
};

// Delete Artifact
export const deleteArtifact = async (artifactId: string) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/artifacts/${artifactId}`,
        {
            method: "PATCH",
        }
    );

    return response;
};
