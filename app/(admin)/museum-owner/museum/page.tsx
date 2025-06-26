import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { Call , Category2, I3Dcube, Layer, Location, Message } from 'iconsax-reactjs';
import Image from 'next/image';
import React from 'react'
import { UploadBanner } from './_components/upload-banner';
import { EditMuseum } from './_components/edit-museum';
import { EditTicket } from './_components/edit-ticket';
import { EditContact } from './_components/edit-contact';
import { EditSchedule } from './_components/edit-schedule';
import { WebillForm } from './_components/webill-form';
import { EditLandscape } from './_components/edit-landscape';
import ScheduleMuseum from './_components/schedule-museum';
import { TicketInfoProps } from '@/types/ticket';
import { ApiResponse } from '@/types/response';
import { apiRequest } from '@/utils/api';
import { ProfileMuseumProps } from '@/types/profile-museum';
import { formatDate } from '@/utils/format';
import { CategoryProps } from '@/app/(website)/(content)/museum/_components/museum-collection';
import { getMuseumId } from '@/utils/session';
import { SchedulesProps } from '@/types/schedules';
import { InputLocation } from './_components/input-location';
import { UploadLogo } from './_components/upload-logo';

export default async function MuseumPage() {
    const breadcrumbs = ["Home", "Museum"];

    // Server-side data fetching
    const response = await apiRequest<ApiResponse<TicketInfoProps>>(`/tickets`);
    const museumId = await getMuseumId();
    const responseProfile = await apiRequest<ApiResponse<ProfileMuseumProps>>(`/profile/museum-owner`, {
        fetchOptions: {
            next: {
                tags: ["profile-museum"]
            }
        }
    });

    const responseCategory = await apiRequest<ApiResponse<CategoryProps[]>>("/museum/categories/museum-category");
    const responseSchedule = await apiRequest<ApiResponse<SchedulesProps[]>>(`/museum/schedule/grouped/${museumId}`);
    const responseScheduleDetail = await apiRequest<ApiResponse<SchedulesProps[]>>(`/museum/schedule/detail`);

    const categories = responseCategory?.payload || [];
    const profile = responseProfile?.payload || null;
    const tickets = response?.payload || null;
    const schedules = responseSchedule?.payload || [];
    const scheduleDetails = responseScheduleDetail?.payload || [];
    console.log("profile", profile)
    // Prepare initial location data from profile
    const initialLocationData = profile?.lat && profile?.lng && profile?.address ? {
        address: profile.address,
        coords: {
            lat: profile.lat,
            lng: profile.lng
        }
    } : null;

    // Generate map URL based on current location or default - this will show a marker
    const mapUrl = profile?.lat && profile?.lng
        ? `https://maps.google.com/maps?q=${profile.lat},${profile.lng}&hl=en&z=15&output=embed`
        : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8046230935715!2d104.92657147452695!3d11.565859544137748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514824227a9d%3A0xb8be437d2b4aa725!2sNational%20Museum%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1747831834460!5m2!1sen!2skh";

    console.log("profile", profile);
    console.log("profile.lat", profile?.lat);
    console.log("profile.lng", profile?.lng);
    console.log("profile.address", profile?.address);
    console.log("initialLocationData", initialLocationData);

    return (
        <>
            <Breadcrumb main="Museum Management" items={breadcrumbs} />
            <Maincard>
                {/* Museum Banner */}
                <div className="grid w-full bg-white shadow-600 relative rounded-md z-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-black/30 rounded-md flex items-center justify-center drop-shadow-600">
                        <h3 className="text-h3 text-white">{profile?.name}</h3>
                    </div>
                    <div className="absolute left-5 -bottom-5 z-20">
                        <div className="relative group">
                            <Image
                                src={profile?.logoLink || ""}
                                width={200}
                                height={200}
                                alt="profile"
                                className="rounded-full w-36 h-36 object-cover"
                            />
                            <div className="p-2 w-fit rounded-full absolute bottom-3 right-0">
                                <UploadLogo logoLink={profile?.logoLink || ""}/>
                            </div>

                            <input
                                id="avatar-upload"
                                type="file"
                                accept="image/*"
                                className="hidden"
                            />

                        </div>
                    </div>
                    <div className="absolute right-5 bottom-5">
                        <UploadBanner bannerLink={profile?.bannerLink || ""}/>
                    </div>
                    <Image src={profile?.bannerLink || ""} className="w-full rounded-md h-62 object-center object-cover" width={1440} height={400} alt="Museum Banner" />
                </div>

                <div className="grid grid-cols-5 w-full gap-7 content-start">
                    <div className="col-span-3 grid gap-7 content-start">
                        {/* About the Museum */}
                        <Innercard className="gap-5">
                            <h6 className="text-s1 text-grey-900">About the Museum</h6>
                            <p className="text-p1 text-grey-800">{profile?.description || ""}</p>
                            <div className="flex gap-7 w-full">
                                <dl className="flex gap-2">
                                    <dt className="text-s2 text-grey-900">Created:</dt>
                                    <dd className="text-p2 text-primary-700">{formatDate(profile?.createdAt || "N/A")}</dd>
                                </dl>
                                <dl className="flex gap-2">
                                    <dt className="text-s2 text-grey-900">Last Updated:</dt>
                                    <dd className="text-p2 text-primary-700">{formatDate(profile?.updatedAt || "N/A")}</dd>
                                </dl>
                            </div>
                            <div className="flex w-full justify-end">
                                <EditMuseum categories={categories} description={profile?.description || ""} name={profile?.name || ""} categoryId={profile?.museumCategory?.museumCategoryId || ""} />
                            </div>
                        </Innercard>
                        <div className="grid grid-cols-3 gap-7">
                            <Innercard className="gap-3">
                                <div className="flex items-center justify-center gap-2">
                                    <Category2 size={20} className="[&>*]:stroke-primary-700" />
                                    <p className="text-s1 text-grey-600">Category</p>
                                </div>
                                <p className="text-s1 text-grey-900 text-center">{profile?.museumCategory?.name || "No category"}</p>
                            </Innercard>
                            <Innercard className="gap-3">
                                <div className="flex items-center justify-center gap-2">
                                    <Layer size={20} className="[&>*]:stroke-primary-700" />
                                    <p className="text-s1 text-grey-600">Total Artifacts</p>
                                </div>
                                <p className="text-s1 text-grey-900 text-center">{profile?.totalArtifact || "0"}</p>
                            </Innercard>
                            <Innercard className="gap-3">
                                <div className="flex items-center justify-center gap-2">
                                    <I3Dcube size={20} className="[&>*]:stroke-primary-700" />
                                    <p className="text-s1 text-grey-600">Total Zones </p>
                                </div>
                                <p className="text-s1 text-grey-900 text-center">{profile?.totalZone || "0"}</p>
                            </Innercard>
                        </div>

                        {/* Upload Landscape */}
                        <Innercard className="gap-5">
                            <h5 className="text-s1 text-grey-900">Upload Landscape</h5>
                            <div className="px-3 py-3 rounded-md border border-grey-400 grid grid-cols-3 lg:max-w-full lg:grid-cols-4 gap-2 w-full">
                                {
                                    profile?.landscapeLink?.images?.map(e => (
                                        <Image key={e} alt={"Museum"} className='w-55 h-50 object-cover rounded-md border-1 border-grey-100' src={e} width={900} height={900} />

                                    ))
                                }
                            </div>
                            <div className="flex w-full justify-end">
                                <EditLandscape landscapeLink={{ images: profile?.landscapeLink?.images || [] }} />                            </div>
                        </Innercard>
                    </div>
                    <div className="col-span-2 grid gap-7 content-start">
                        {/* Museum Schedule */}
                        <Innercard className="gap-5">
                            <h5 className="text-s1 text-grey-900">Museum Schedule</h5>
                            <ScheduleMuseum items={schedules || []} />
                            <div className="flex w-full justify-end">
                                <EditSchedule schedules={scheduleDetails || []} />
                            </div>
                        </Innercard>
                        {/* Ticket Prices */}
                        <Innercard className="gap-5">
                            <h5 className="text-s1 text-grey-900">Ticket Prices</h5>
                            <div className="px-5 py-3 rounded-md border border-grey-400 grid gap-2">
                                <div className="flex w-full items-center justify-between">
                                    <p className="text-p1 text-grey-900">{(tickets?.foreignPrice || 0) * 4000} riels / ${tickets?.foreignPrice}</p>
                                    <p className="text-p1 text-grey-900">Foreigner</p>
                                </div>
                                <div className="flex w-full items-center justify-between">
                                    <p className="text-p1 text-grey-900">{(tickets?.localPrice || 0) * 4000} riels / ${tickets?.localPrice}</p>
                                    <p className="text-p1 text-grey-900">Local</p>
                                </div>
                                <div className="flex w-full items-center justify-between">
                                    <p className="text-p1 text-grey-900">Total Slot</p>
                                    <p className="text-p1 text-grey-900">{tickets?.totalSlot || "N/A"}</p>
                                </div>
                            </div>
                            <div className="flex w-full justify-end">
                                <EditTicket foreignPrice={tickets?.foreignPrice || 0} localPrice={tickets?.localPrice || 0} totalSlot={tickets?.totalSlot || 0} />
                            </div>
                        </Innercard>

                        {/* Contact Information */}
                        <Innercard className="gap-5">
                            <h6 className="text-s1 text-grey-900">Contact Information</h6>
                            <div className="flex items-center gap-3">
                                <Call size={16} className="[&>*]:stroke-primary-700" />
                                <p className="text-p1 text-grey-900">{profile?.contactNumber || "N/A"}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Message size={16} className="[&>*]:stroke-primary-700" />
                                <p className="text-p1 text-grey-900">{profile?.appUserRegister?.email}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Location size={16} className="[&>*]:stroke-primary-700" />
                                <p className="text-p1 text-grey-900">{profile?.address || "N/A"}</p>
                            </div>
                            <div className="flex w-full justify-end">
                                <EditContact currentContactNumber={profile?.contactNumber || ""} />
                            </div>
                        </Innercard>
                    </div>
                </div>

                {/* WeBill 365 */}
                <WebillForm />

                {/* Museum Location with existing data */}
                <Innercard className="gap-5">
                    <h5 className="text-s1 text-grey-900">Museum Location</h5>

                    <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                        <iframe
                            className="w-full h-full"
                            src={mapUrl}
                            loading="lazy"
                        ></iframe>
                    </div>

                    {/* Pass existing location data to InputLocation */}
                    <InputLocation
                        initialValue={initialLocationData || undefined}
                    />
                </Innercard>
            </Maincard>
        </>
    )
}