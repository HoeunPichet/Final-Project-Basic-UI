import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { JSX } from "react";
import { SelectCategoryMuseum } from "./select-category-museum";
import { MusuemCategoryProps } from "@/types/museum";

export const CategoryMuseum = async (): Promise<JSX.Element> => {
    const response = await apiRequest<ApiResponse<MusuemCategoryProps[]>>("/museum/categories/museum-category");
    const category = response?.payload || [];
    return (
        <>
            <SelectCategoryMuseum items={category} />
        </>
    );
}
