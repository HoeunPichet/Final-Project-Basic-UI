import { MuseumDetailProps } from "@/types/museum"
import { formatPhoneNumber } from "@/utils/format";
import { Call, Location, Sms } from "iconsax-reactjs"
import Image from "next/image"

export const MuseumFooter: React.FC<{ payload: MuseumDetailProps | null }> = ({ payload }) => {
    console.log("OOOOOOOOOOOO", payload);

    return (
        <footer className="bg-white pt-12 sm:pt-16 lg:pt-20 w-full">
            <section className="container pd-screen grid gap-6 sm:gap-8 lg:gap-10">
                <h4 className="text-h4 text-center text-grey-900">CONTACT MUSEUM</h4>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
                    {/* Email */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-22 lg:h-22 rounded-full bg-primary-700 flex items-center justify-center">
                            <Sms size={40} color="white" />
                        </div>
                        <h5 className="text-s1 text-grey-900">EMAIL (DIRECT MESSAGE)</h5>
                        <div className="flex gap-2">
                            <Image src={"/auth/romdol.svg"} width={16} height={16} alt="Romdom" />
                            <p className="text-p1 text-grey-900">{payload?.appUserRegister?.email || "N/A"}</p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-22 lg:h-22 rounded-full bg-primary-700 flex items-center justify-center">
                            <Call size={40} color="white" />
                        </div>
                        <h5 className="text-s1 text-grey-900">PHONE (LANDLINE)</h5>
                        <div className="flex gap-2">
                            <Image src={"/auth/romdol.svg"} width={16} height={16} alt="Romdom" />
                            <p className="text-p1 text-grey-900">{formatPhoneNumber(payload?.contactNumber || "") || "N/A"}</p>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex flex-col items-center gap-4 sm:col-span-2 lg:col-span-1">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-22 lg:h-22 rounded-full bg-primary-700 flex items-center justify-center">
                            <Location size={40} color="white" />
                        </div>
                        <h5 className="text-s1 text-grey-900">LOCATION (MUSEUM)</h5>
                        <div className="flex gap-2">
                            <Image src={"/auth/romdol.svg"} width={16} height={16} alt="Romdom" />
                            <p className="text-p1 text-grey-900">{payload?.address || "N/A"}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Image */}
            <div className="container mt-8 sm:mt-10 lg:mt-12 w-full max-w-full overflow-hidden flex justify-between">
                <Image
                    src="/footer/footer.svg"
                    className="mx-auto w-full object-cover"
                    width={1453}
                    height={81}
                    alt="Footer Image"
                />
            </div>

            {/* All Rights Reserved */}
            <div className="h-auto sm:h-12 bg-primary-700 flex items-center justify-center">
                <p className="text-p1 text-white text-center px-2 py-1">
                    © 2025 Korea Software HRD Center | All Rights Reserved
                </p>
            </div>
        </footer>
    )
}
