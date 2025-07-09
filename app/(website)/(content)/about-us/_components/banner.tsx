import { useTranslations } from "next-intl";
import Image from "next/image";
import { FC } from "react";

export const Banner: FC = () => {
    const t = useTranslations("aboutUsPage")

    return (
        <>
            <section className="w-full relative" >
                <Image src={"/images/us.jpg"} className="w-full h-[24rem] sm:h-[33rem] object-cover" width={1440} height={534} alt="BTB Member" priority />
                <div className="absolute top-0 left-0 bg-gradient-to-r from-black/80 to-black/50 w-full h-full flex justify-center items-center">
                    <div className="container pd-screen flex flex-col gap-5 items-center justify-center">
                        <h1 className="text-center text-white text-2xl sm:text-4xl font-bold drop-shadow-600">{t("btbClass")}</h1>
                        <div className="w-28 h-1 bg-yellow-600 rounded-full"></div>
                        <p className="text-center text-white text-lg sm:text-2xl italic font-normal drop-shadow-600">
                            <q>{t("p1")} <br></br>{t("p2")}</q>
                        </p>
                        <div className="bg-white/30 border-2 w-fit px-5 py-2 drop-shadow-600 rounded-full text-s2 border-white text-white">
                            {t("class")}
                        </div>
                        <div className="hidden md:flex gap-4 md:mt-5 shrink-0 w-fit">
                            <dl className="basis-40 lg:basis-48 shrink-0 flex flex-col gap-2 p-3 rounded-lg border border-white/50 bg-white/10 backdrop-blur-xs">
                                <dd className="text-center text-white font-black text-3xl">7</dd>
                                <dt className="text-center text-grey-200 font-medium text-sm">Team Members</dt>
                            </dl>
                            <dl className="basis-40 lg:basis-48 shrink-0 flex flex-col gap-2 p-3 rounded-lg border border-white/50 bg-white/10 backdrop-blur-xs">
                                <dd className="text-center text-white font-black text-3xl">3</dd>
                                <dt className="text-center text-grey-200 font-medium text-sm">Expert Mentors</dt>
                            </dl>
                            <dl className="basis-40 lg:basis-48 shrink-0 flex flex-col gap-2 p-3 rounded-lg border border-white/50 bg-white/10 backdrop-blur-xs">
                                <dd className="text-center text-primary-300 font-black text-3xl">2025</dd>
                                <dt className="text-center text-grey-200 font-medium text-sm">Graduation</dt>
                            </dl>
                            <dl className="basis-40 lg:basis-48 shrink-0 flex flex-col gap-2 p-3 rounded-lg border border-white/50 bg-white/10 backdrop-blur-xs">
                                <dd className="text-center text-white font-black text-3xl">∞</dd>
                                <dt className="text-center text-grey-200 font-medium text-sm">Cultural Experiences</dt>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>
            {/* Small Screen */}
            <div className="container pd-screen grid grid-cols-2 sm:grid-cols-4 md:hidden gap-4 mt-10">
                <dl className="flex flex-col gap-2 p-3 rounded-lg bg-white shadow-lg">
                    <dd className="text-center text-primary-700 font-black text-3xl">7</dd>
                    <dt className="text-center text-grey-200 font-medium text-sm">Team Members</dt>
                </dl>
                <dl className="flex flex-col gap-2 p-3 rounded-lg bg-white shadow-lg">
                    <dd className="text-center text-primary-700 font-black text-3xl">3</dd>
                    <dt className="text-center text-grey-200 font-medium text-sm">Expert Mentors</dt>
                </dl>
                <dl className="flex flex-col gap-2 p-3 rounded-lg bg-white shadow-lg">
                    <dd className="text-center text-primary-700 font-black text-3xl">2025</dd>
                    <dt className="text-center text-grey-200 font-medium text-sm">Graduation</dt>
                </dl>
                <dl className="flex flex-col gap-2 p-3 rounded-lg bg-white shadow-lg">
                    <dd className="text-center text-primary-700 font-black text-3xl">∞</dd>
                    <dt className="text-center text-grey-200 font-medium text-sm">Cultural Experiences</dt>
                </dl>
            </div>
        </>
    );
}
