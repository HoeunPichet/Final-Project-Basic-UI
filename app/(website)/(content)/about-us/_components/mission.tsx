import HeadingTitle from "@/components/feature/label/heading-title";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FC } from "react";

export const Mission: FC = () => {
    const t = useTranslations("aboutUsPage")

    return (
        <>
            {/* Our Mission Title */}
            <div className="pd-screen mt-20 text-center">
                <HeadingTitle titleKey="ourMission.title" highlightKey="ourMission.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>

            {/* Our Mission Section */}
            <section className="pd-screen container flex flex-wrap justify-center items-center gap-5 sm:gap-10 mt-14">
                {/* Global Reach */}
                <div className="group relative overflow-hidden h-66 basis-full sm:basis-75 md:basis-80 flex p-5 items-center justify-center rounded-lg transition-all duration-500 hover:-translate-y-3 sm:hover:-translate-y-5 border border-primary-100 bg-white hover:bg-primary-700">
                    <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                        <Image src={"/icon/global.png"} className="w-20 h-20 mb-5" width={160} height={160} alt="Global Reach" />
                        <h2 className="text-primary-700 group-hover:text-white text-xl sm:text-2xl font-bold">{t("goal1")}</h2>
                        <p className="text-lg font-medium text-grey-800 group-hover:text-grey-50 text-center">
                            {t("desc1")}
                        </p>
                    </div>
                    <div className="bg-primary-50/80 group-hover:bg-primary-50/50 h-32 w-32 rounded-full absolute -bottom-12 -right-16"></div>
                </div>
                {/* Knowledge */}
                <div className="group relative overflow-hidden h-66 basis-full sm:basis-75 md:basis-80 flex p-5 items-center justify-center rounded-lg transition-all duration-500 hover:-translate-y-3 sm:hover:-translate-y-5 border border-primary-100 bg-white hover:bg-primary-700">
                    <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                        <Image src={"/icon/books.png"} className="w-20 h-20 mb-5" width={160} height={160} alt="Knowledge" />
                        <h2 className="text-primary-700 group-hover:text-white text-xl sm:text-2xl font-bold">{t("goal2")}</h2>
                        <p className="text-lg font-medium text-grey-800 group-hover:text-grey-50 text-center">
                            {t("desc2")}
                        </p>
                    </div>
                    <div className="bg-primary-50/80 group-hover:bg-primary-50/50 h-32 w-32 rounded-full absolute -bottom-12 -right-16"></div>
                </div>
                {/* Stewardship */}
                <div className="group relative overflow-hidden h-66 basis-full sm:basis-75 md:basis-80 flex p-5 items-center justify-center rounded-lg transition-all duration-500 hover:-translate-y-3 sm:hover:-translate-y-5 border border-primary-100 bg-white hover:bg-primary-700">
                    <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                        <Image src={"/icon/stewardship.png"} className="w-20 h-20 mb-5" width={160} height={160} alt="Stewardship" />
                        <h2 className="text-primary-700 group-hover:text-white text-xl sm:text-2xl font-bold">{t("goal3")}</h2>
                        <p className="text-lg font-medium text-grey-800 group-hover:text-grey-50 text-center">
                            {t("desc3")}
                        </p>
                    </div>
                    <div className="bg-primary-50/80 group-hover:bg-primary-50/50 h-32 w-32 rounded-full absolute -bottom-12 -right-16"></div>
                </div>
            </section>
        </>
    );
}
