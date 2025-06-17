
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { ProfileMuseumProps } from "@/types/profile-museum";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
export default async function ProfileMuseum() {
    const response = await apiRequest<ApiResponse<ProfileMuseumProps>>(`/profile/museum-owner`, {
        fetchOptions: {
            next: {
                tags: ["profile-museum"]
            }
        }
    });
    console.log("response", response)
    const profile = response?.payload || null;
    return (
        <>
            <div className="inline-flex items-center gap-2">
                <div className="h-10 w-10 p-px rounded-full border shrink-0">
                    <SmartImage src={profile?.logoLink || ""} fallbackSrc="/profile/default.jpg" alt={profile?.name || ""} width={50} height={50} className="h-full w-full rounded-full object-cover" />
                </div>
                <h6 className="text-btn-sm max-w-36 line-clamp-2">{profile?.name || ""}</h6>
            </div>
        </>
    )
}
