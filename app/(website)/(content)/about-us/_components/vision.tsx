import HeadingTitle from "@/components/feature/label/heading-title";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FC } from "react";

export const Vision: FC = () => {
    const t = useTranslations("aboutUsPage")

    return (
        <>
            <article className="py-12 px-5 md:px-10 sm:mt-20">
                <div className="pd-screen container overflow-hidden relative bg-primary-50 rounded-2xl py-10">
                    {/* Background */}
                    <div className="absolute -bottom-6 -left-1">
                        <Image src={"/icon/bg-image.svg"} className="w-90 h-90 -rotate-180" width={500} height={500} alt="Our Vision" />
                    </div>
                    {/* Our Vision Title */}
                    <div className="text-center">
                        <HeadingTitle
                            titleKey="ourVision.title"
                            highlightKey="ourVision.highlight"
                            first={true}
                            namespace="aboutUsPage"
                        />
                    </div>
                    {/* Our Vision Section */}
                    <section className="relative mt-10 sm:mt-16 grid grid-cols-5 gap-10">
                        <div className="col-span-full lg:col-span-2 flex items-center shrink-0 w-full">
                            <Image src={"/images/vision-board.png"} className="float-up-down w-70 sm:w-90 h-70 sm:h-90 shrink-0 mx-auto" width={500} height={500} alt="Our Vision" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 col-span-full lg:col-span-3">
                            <div className="flex flex-col justify-center gap-4 px-7 rounded-lg transition-all duration-500 bg-white p-7 border border-grey-100 hover:translate-x-3">
                                <h3 className="text-primary-700 text-2xl font-bold whitespace-nowrap flex items-center gap-3">
                                    <span className="flex items-center justify-center bg-gradient-to-r from-orange-500 to-orange-600 w-10 h-10 rounded-lg text-lg">🚀</span>
                                    <p>{t("goal4")}</p>
                                </h3>
                                <p className="text-lg font-medium text-grey-800">
                                    {t("desc4")}
                                </p>
                            </div>
                            <div className="flex flex-col justify-center gap-4 px-7 rounded-lg transition-all duration-500 bg-white p-7 border border-grey-100 hover:translate-x-3">
                                <h3 className="text-primary-700 text-2xl font-bold whitespace-nowrap flex items-center gap-3">
                                    <span className="flex items-center justify-center bg-gradient-to-r from-cyan-600 to-cyan-700 w-10 h-10 rounded-lg text-lg">💡</span>
                                    <p>{t("goal5")}</p>
                                </h3>
                                <p className="text-lg font-medium text-grey-800">
                                    {t("desc5")}
                                </p>
                            </div>
                            <div className="flex flex-col justify-center gap-4 px-7 rounded-lg transition-all duration-500 bg-white p-7 border border-grey-100 hover:translate-x-3">
                                <h3 className="text-primary-700 text-2xl font-bold whitespace-nowrap flex items-center gap-3">
                                    <span className="flex items-center justify-center bg-gradient-to-r from-emerald-600 to-emerald-700 w-10 h-10 rounded-lg text-lg">🌱</span>
                                    <p>{t("goal6")}</p>
                                </h3>
                                <p className="text-lg font-medium text-grey-800">
                                    {t("desc6")}
                                </p>
                            </div>
                        </div>
                    </section>
                </div >
            </article >
        </>
    );
}
