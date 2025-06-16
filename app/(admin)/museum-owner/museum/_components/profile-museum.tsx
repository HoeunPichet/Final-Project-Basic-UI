
import { ProfileMuseumProps } from "@/types/profile-museum";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import Image from "next/image";
export default async function ProfileMuseum() {
    const response = await apiRequest<ApiResponse<ProfileMuseumProps>>(`/profile/museum-owner`, {
        fetchOptions: {
            next: {
                tags: ["profile-museum"]
            }
        }
    });
    console.log("response" ,response)
    const profile = response?.payload || null;
    return (
        <>
            <div className="inline-flex items-center gap-2">
                <Image src={
                    profile?.logoLink || ""
                } alt={profile?.name || ""} width={50} height={50} className="h-9 w-9 object-cover" />
                <h6 className="text-btn-sm">{profile?.name || ""}</h6>
            </div>
        </>
    )
}
