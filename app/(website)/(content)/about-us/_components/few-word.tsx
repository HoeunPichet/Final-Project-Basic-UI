import HeadingTitle from "@/components/feature/label/heading-title";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FC } from "react";

export const FewWord: FC = () => {
    const t = useTranslations("aboutUsPage")

    return (
        <>
            <section className="pd-screen container grid grid-cols-5 gap-5 sm:gap-10 mt-10 md:mt-20">
                <div className="order-last lg:order-first col-span-full lg:col-span-2 relative rounded-lg w-full grid grid-cols-1 items-center justify-center gap-5 content-start">
                    <Image src={"/images/btb-football.jpg"} className="object-cover border-6 border-white h-full sm:h-60 lg:h-40 w-full xl:w-80 rounded-lg shadow-lg mx-auto" width={500} height={500} alt="BTB Football Team" priority />
                    <div className="hidden sm:grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 w-full items-center justify-center gap-5">
                        <Image src={"/images/korean_team.jpg"} className="object-cover border-6 border-white h-60 lg:h-40 rounded-lg shadow-lg" width={500} height={500} alt="BTB Team" priority />
                        <Image src={"/images/birthday.jpg"} className="object-cover border-6 border-white h-60 lg:h-40 rounded-lg shadow-lg" width={500} height={500} alt="Birthday Photo" priority />
                    </div>
                </div>
                <div className="col-span-full lg:col-span-3">
                    <div className="text-justify">
                        <div className="relative">
                            <HeadingTitle title={t("heading")} className="pb-4 md:pb-8" />
                            <div className="absolute -bottom-2 left-0 w-32 md:w-48 h-1 md:h-1 bg-primary-700 rounded-full mb-5"></div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <p className="text-p1 text-justify">
                                {t("para1")}
                            </p>
                            <p className="text-p1 text-justify">
                                {t("para2")}
                            </p>
                            <p className="text-p1 text-justify">
                                {t("para3")}
                            </p>
                            <p className="text-p1 text-justify">
                                {t("para4")}
                            </p>
                        </div>
                    </div>
                </div>
            </section >
        </>
    );
}
