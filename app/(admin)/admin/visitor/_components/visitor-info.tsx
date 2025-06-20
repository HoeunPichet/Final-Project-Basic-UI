import { SmartImage } from "@/components/feature/fallback/smart-image";
import { VisitorProps } from "@/types/visitor";
import { formatDate, formatPhoneNumber } from "@/utils/format";

export const VisitorInfo: React.FC<{ visitor: VisitorProps | null }> = ({ visitor }) => {
    return (
        <section className="grid w-full content-start">
            <div className="w-full pb-3 border-b border-grey-100">
                <span className="text-s1 text-primary-700">Personal Information</span>
            </div>
            <div className="grid gap-5">
                <div className="w-full flex items-center justify-center mt-5">
                    <div className="w-28 h-28">
                        <SmartImage src={visitor?.profileImageLink || ""} fallbackSrc="/profile/default.jpg" className="w-full h-full object-cover rounded-full" width={130} height={130} alt={visitor?.fullName || ""} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-5 [&>*>*>dt]:w-32">
                    <div className="grid gap-5 content-start">
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Full Name:</dt>
                            <dd className="text-p1 text-grey-800">{visitor?.fullName || "N/A"}</dd>
                        </dl>
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Gender:</dt>
                            <dd className="text-p1 text-grey-800">{visitor?.gender || "N/A"}</dd>
                        </dl>
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Email:</dt>
                            <dd className="text-p1 text-grey-800">{visitor?.appUserRegister?.email || "N/A"}</dd>
                        </dl>
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Tel:</dt>
                            <dd className="text-p1 text-grey-800">{formatPhoneNumber(visitor?.contactNumber || "") || "N/A"}</dd>
                        </dl>
                    </div>
                    <div className="grid gap-5 content-start">
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Date of Birth:</dt>
                            <dd className="text-p1 text-grey-800">{formatDate(visitor?.dob || "") || "N/A"}</dd>
                        </dl>
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Joint Since:</dt>
                            <dd className="text-p1 text-grey-800">{formatDate(visitor?.createdAt || "") || "N/A"}</dd>
                        </dl>
                        <dl className="flex gap-2">
                            <dt className="text-s2 text-grey-900">Last Update:</dt>
                            <dd className="text-p1 text-grey-800">{formatDate(visitor?.updatedAt || "") || "N/A"}</dd>
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
