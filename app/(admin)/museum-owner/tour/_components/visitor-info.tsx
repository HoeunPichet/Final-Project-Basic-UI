import { SmartImage } from "@/components/feature/fallback/smart-image";
import { TourProps } from "@/types/tour";
import { formatPhoneNumber } from "@/utils/format";
import { Call, Sms, User } from "iconsax-reactjs";

export const VisitorInfo: React.FC<{ tour: TourProps | null }> = ({ tour }) => {

    return (
        <div className="grid gap-5 w-full">
            <h6 className="text-p2 text-grey-600">Visitor Information</h6>
            <div className="grid gap-5 w-full">
                <div className="flex items-center justify-center p-5">
                    <div className="w-36 h-36">
                        <SmartImage src={tour?.visitor?.profileImageLink || ""} fallbackSrc="/profile/default.jpg" className="w-full h-full rounded-full border-2 border-grey-100 object-cover" width={140} height={140} alt="Profile" />
                    </div>
                </div>
                <div className="rounded-md bg-slate-light px-3 py-2.5 flex gap-5 items-center">
                    <User size={24} className="[&>*]:stroke-grey-900" />
                    <dl className="flex gap-2 items-center">
                        <dt className="text-p2 text-grey-900">Visitor Name: </dt>
                        <dd className="text-p3 text-grey-900">{tour?.visitor?.fullName || "N/A"}</dd>
                    </dl>
                </div>
                <div className="rounded-md bg-slate-light px-3 py-2.5 flex gap-5 items-center">
                    <Sms size={24} className="[&>*]:stroke-grey-900" />
                    <dl className="flex gap-2 items-center">
                        <dt className="text-p2 text-grey-900">Email: </dt>
                        <dd className="text-p3 text-grey-900">{tour?.visitor?.appUserRegister?.email || "N/A"}</dd>
                    </dl>
                </div>
                <div className="rounded-md bg-slate-light px-3 py-2.5 flex gap-5 items-center">
                    <Call size={24} className="[&>*]:stroke-grey-900" />
                    <dl className="flex gap-2 items-center">
                        <dt className="text-p2 text-grey-900">Contact Number: </dt>
                        <dd className="text-p3 text-grey-900">{formatPhoneNumber(tour?.visitor?.contactNumber || "") || "N/A"}</dd>
                    </dl>
                </div>
            </div>
        </div>
    );
}
