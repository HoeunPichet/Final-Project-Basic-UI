"use client";
import { Call, Clock, TickCircle, Timer1 } from "iconsax-reactjs";
import Link from "next/link";
import Image from "next/image";
import { Museum } from "@/types/museum";

type MuseumCardProps = {
    museums: Museum[];
    currentTab: string;
};

export const MuseumCard = ({ museums, currentTab }: MuseumCardProps) => {
    const filtered = Array.isArray(museums)
        ? museums.filter((m) => (currentTab === "all" ? true : m.status === currentTab))
        : [];

    // if (process.env.NODE_ENV === "development") {
    //     console.log("MuseumCard received museums:", museums);
    // }

    return (
        <div className="grid grid-cols-2 w-full gap-5 mt-7">
            {filtered.length > 0 ? (
                filtered.map((item) => (
                    <Link
                        key={item.museumId}
                        href={`/admin/museum/${item.museumId}?status=${item.status}`}
                        className="w-full rounded-md border border-grey-100 flex gap-5 p-5 items-start"
                    >
                        {item.bannerLink ? (
                            <Image
                                src={item.bannerLink}
                                className="rounded-md w-45 h-52 object-cover"
                                width={180}
                                height={200}
                                alt={item.name || ""}
                            />
                        ) : (
                            <div className="rounded-md w-45 h-52 bg-grey-200" /> // Placeholder
                        )}
                        <div className="grow-1 grid gap-3">
                            <h6 className="text-h6 text-grey-900 line-clamp-1">{item.name || ""}</h6>
                            <p className="text-p1 text-grey-800 line-clamp-2">{item.description || ""}</p>
                            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                            <div className="flex gap-2 w-full">
                                <Clock size={18} className="[&>*]:stroke-primary-700" />
                                <dl className="flex gap-2">
                                    <dt className="text-p4 text-grey-900">Created Date:</dt>
                                    <dd className="text-p4 text-primary-700">
                                        {item.createdAt?.split("T")[0] || ""}
                                    </dd>
                                </dl>
                            </div>
                            <div className="flex gap-2 w-full">
                                <Call size={18} className="[&>*]:stroke-primary-700" />
                                <dl className="flex gap-2">
                                    <dt className="text-p4 text-grey-900">Tel:</dt>
                                    <dd className="text-p4 text-primary-700">
                                        <span>(+855) </span>
                                        <span className="text-grey-900">{item.contactNumber || ""}</span>
                                    </dd>
                                </dl>
                            </div>
                            <div className="flex w-full justify-end">
                                {item.status === "approve" && (
                                    <div className="flex items-center gap-2 rounded-md px-3 py-1.5 bg-light-green">
                                        <TickCircle
                                            size={20}
                                            className="[&>*]:fill-green [&>*]:stroke-white"
                                        />
                                        <span className="text-p3 text-grey-900">Approved</span>
                                    </div>
                                )}
                                {item.status === "request" && (
                                    <div className="flex items-center gap-2 rounded-md px-3 py-1.5 bg-yellow/30">
                                        <Timer1 size={20} className="[&>*]:stroke-yellow" />
                                        <span className="text-p3 text-grey-900">Pending</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Link>
                ))
            ) : (
                <p className="text-p1 text-grey-800">No museums found.</p>
            )}
        </div>
    );
};