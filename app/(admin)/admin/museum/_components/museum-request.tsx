import Innercard from "@/components/feature/card/inner-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Call, Location, Message, Timer1 } from "iconsax-reactjs";
import { FC } from "react";
import { ConfirmApproval } from "./confirm-approval";
import { ConfirmRequest } from "./confirm-request";
import { Museum } from "@/types/museum";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { formatDate, formatPhoneNumber } from "@/utils/format";
import { MarkMap } from "@/components/feature/lib/mark-map";

type MuseumRequestProps = {
    museum: Museum | null;
};

export const MuseumRequest: FC<MuseumRequestProps> = ({ museum }) => {
    return (
        <>
            <div className="grid w-full bg-white shadow-600 relative rounded-md">
                <div className="absolute z-10 top-0 left-0 w-full h-full bg-black/30 flex items-center justify-center drop-shadow-600">
                    <h3 className="text-h3 text-white">{museum?.name || ""}</h3>
                </div>
                <SmartImage
                    src={museum?.bannerLink || ""}
                    fallbackSrc={`https://placehold.co/500x100/f3f3f3/a1a1a1?text=${museum?.name || ""}`}
                    className="w-full rounded-md h-62 object-center object-cover"
                    width={1440}
                    height={400}
                    alt="Museum Banner"
                />
                <div className="absolute left-5 -bottom-5 w-36 h-36 z-20">
                    <SmartImage
                        src={museum?.logoLink || ""}
                        fallbackSrc="/profile/default.jpg"
                        width={200}
                        height={200}
                        alt="Profile"
                        className="rounded-full border-4 w-36 h-36 object-cover"
                    />
                </div>
            </div>

            <div className="grid grid-cols-5 w-full gap-7 content-start">
                <div className="col-span-3 grid gap-7 content-start">
                    {/* About the Museum */}
                    <Innercard className="gap-5">
                        <h6 className="text-s1 text-grey-900">
                            About the Museum
                        </h6>
                        <p className="text-p1 text-grey-800 whitespace-pre-line">
                            {museum?.description || ""}
                        </p>
                        <div className="flex gap-7 w-full">
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Created:
                                </dt>
                                <dd className="text-p2 text-primary-700">
                                    {formatDate(museum?.createdAt || "") ||
                                        "N/A"}
                                </dd>
                            </dl>
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Last Updated:
                                </dt>
                                <dd className="text-p2 text-primary-700">
                                    {formatPhoneNumber(
                                        museum?.updatedAt || ""
                                    ) || "N/A"}
                                </dd>
                            </dl>
                        </div>
                        <div className="flex items-center gap-2 rounded-md w-fit px-3 py-1.5 bg-yellow/30">
                            <Timer1 size={20} className="[&>*]:stroke-yellow" />
                            <span className="text-p3 text-grey-900">
                                Pending
                            </span>
                        </div>
                    </Innercard>
                    {/* Message to Museum */}
                    <Innercard className="space-y-5">
                        <h5 className="text-s1 text-grey-900">
                            Message to Museum
                        </h5>
                        <Input placeholder="Send direct message to museum" />
                        <div className="ml-auto">
                            <Button>
                                <Message size={24} color="#fff" />
                                Send Message
                            </Button>
                        </div>
                    </Innercard>
                </div>
                <div className="col-span-2 grid gap-7 content-start">
                    {/* Contact Information */}
                    <Innercard className="gap-5">
                        <h6 className="text-s1 text-grey-900">
                            Contact Information
                        </h6>
                        <div className="flex items-center gap-3">
                            <Call
                                size={16}
                                className="[&>*]:stroke-primary-700"
                            />
                            <p className="text-p1 text-grey-900">
                                {formatDate(museum?.contactNumber || "") ||
                                    "N/A"}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Message
                                size={16}
                                className="[&>*]:stroke-primary-700"
                            />
                            <p className="text-p1 text-grey-900">
                                {museum?.appUserRegister?.email || "N/A"}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Location
                                size={16}
                                className="[&>*]:stroke-primary-700"
                            />
                            <p className="text-p1 text-grey-900">
                                {museum?.address || "N/A"}
                            </p>
                        </div>
                    </Innercard>
                    {/* Museum Approval */}
                    <Innercard className="gap-5">
                        <h6 className="text-s1 text-grey-900">
                            Museum Approval
                        </h6>
                        <div className="flex items-center gap-5">
                            <ConfirmApproval museumId={museum?.museumId || ""} />
                            <ConfirmRequest />
                        </div>
                    </Innercard>
                </div>
            </div>

            {/* Google Map */}
            <Innercard className="space-y-5">
                <h5 className="text-s1 text-grey-900">Museum Location</h5>
                <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                    <MarkMap
                        center={{
                            lat: museum?.lat || 0,
                            lng: museum?.lng || 0,
                        }}
                        zoom={15}
                        markers={[
                            {
                                id: museum?.museumId || "",
                                position: {
                                    lat: museum?.lat || 0,
                                    lng: museum?.lng || 0,
                                },
                                title: museum?.name || "",
                            },
                        ]}
                    />
                </div>
            </Innercard>
        </>
    );
}
