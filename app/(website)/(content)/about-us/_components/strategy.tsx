import HeadingTitle from "@/components/feature/label/heading-title";
import { useTranslations } from "next-intl";
import { FC } from "react";

export const Strategy: FC = () => {
    const t = useTranslations("aboutUsPage")

    return (
        <>
            <div className="pd-screen mt-5 sm:mt-20 text-center">
                <HeadingTitle titleKey="ourStrategy.title" highlightKey="ourStrategy.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>
            <section className="pd-screen container mt-10">
                <div className="flex justify-center w-full">
                    <h3 className="text-center w-full md:w-2/3 text-h6 text-grey-900">
                        {t("approach")}
                    </h3>
                </div>

                <div className="flex flex-wrap xl:flex-nowrap justify-center 2xl:px-20 gap-5 md:gap-10 mt-12">
                    {/* Comprehensive Coverage */}
                    <div className="basis-full md:basis-[45%] lg:basis-2/5 xl:basis-1/3 flex flex-col gap-3 p-7 border border-white bg-primary-700 rounded-lg relative transition-all duration-500 hover:-translate-y-3">
                        <dl className="flex flex-col gap-5 pr-14">
                            <dt className="text-white text-2xl font-bold">{t("header1")}</dt>
                            <dd className="text-white">{t("title1")}</dd>
                        </dl>
                        <div className="absolute bottom-16 right-0 h-12 w-12 bg-primary-700 rounded-full z-10"></div>
                        <div className="w-6 h-6 bg-white absolute bottom-[3.9rem] -right-0.5"></div>
                        <div className="absolute bottom-0 right-16 h-12 w-12 bg-primary-700 rounded-full z-10"></div>
                        <div className="w-6 h-6 bg-white absolute -bottom-0.5 right-[3.9rem]"></div>
                        <div className="absolute -bottom-1 -right-1 h-17 w-17 p-1.5 flex items-center justify-center rounded-tl-4xl bg-white">
                            <div className="flex items-center justify-center w-full h-full bg-primary-700 rounded-full">
                                <span className="text-white text-xl font-black">1</span>
                            </div>
                        </div>
                    </div>
                    {/* Authentic Representation */}
                    <div className="basis-full md:basis-[45%] lg:basis-2/5 xl:basis-1/3 flex flex-col gap-3 p-7 border border-white bg-grey-50 rounded-lg relative transition-all duration-500 hover:-translate-y-3">
                        <dl className="flex flex-col gap-5 pr-14">
                            <dt className="text-grey-900 text-2xl font-bold">{t("header2")}</dt>
                            <dd className="text-grey-800">{t("title2")}</dd>
                        </dl>
                        <div className="absolute bottom-16 right-0 h-12 w-12 bg-grey-50 rounded-full z-10"></div>
                        <div className="w-6 h-6 bg-white absolute bottom-[3.9rem] -right-0.5"></div>
                        <div className="absolute bottom-0 right-16 h-12 w-12 bg-grey-50 rounded-full z-10"></div>
                        <div className="w-6 h-6 bg-white absolute -bottom-0.5 right-[3.9rem]"></div>
                        <div className="absolute -bottom-1 -right-1 h-17 w-17 p-1.5 flex items-center justify-center rounded-tl-4xl bg-white">
                            <div className="flex items-center justify-center w-full h-full bg-grey-50 rounded-full">
                                <span className="text-grey-900 text-xl font-black">2</span>
                            </div>
                        </div>
                    </div>
                    {/* Visitor-Centric Design */}
                    <div className="basis-full md:basis-[45%] lg:basis-2/5 xl:basis-1/3 flex flex-col gap-3 p-7 border border-white bg-primary-700 rounded-lg relative transition-all duration-500 hover:-translate-y-3">
                        <dl className="flex flex-col gap-5 pr-14">
                            <dt className="text-white text-2xl font-bold">{t("header3")}</dt>
                            <dd className="text-white">{t("title3")}</dd>
                        </dl>
                        <div className="absolute bottom-16 right-0 h-12 w-12 bg-primary-700 rounded-full z-10"></div>
                        <div className="w-6 h-6 bg-white absolute bottom-[3.9rem] -right-0.5"></div>
                        <div className="absolute bottom-0 right-16 h-12 w-12 bg-primary-700 rounded-full z-10"></div>
                        <div className="w-6 h-6 bg-white absolute -bottom-0.5 right-[3.9rem]"></div>
                        <div className="absolute -bottom-1 -right-1 h-17 w-17 p-1.5 flex items-center justify-center rounded-tl-4xl bg-white">
                            <div className="flex items-center justify-center w-full h-full bg-primary-700 rounded-full">
                                <span className="text-white text-xl font-black">3</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
