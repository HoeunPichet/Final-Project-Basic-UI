import { PopularMuseum } from "@/app/(website)/(content)/(home)/_components/popular-museum";
import HeadingTitle from "@/components/feature/label/heading-title";
import ParticlesComponent from "@/components/feature/lib/particles";
import ViewArtifact from "@/components/feature/lib/view-artifact";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "iconsax-reactjs";
import Link from "next/link";
import { Suspense } from "react";
import { PopularMuseumSkeleton } from "./_components/popular-skeleton";
import ExploreSkeleton from "./_components/explore-skeleton";
import { MuseumEventGroup } from "./_components/museum-event-group";
import { MuseumEventSkeleton } from "./_components/museum-event-skeleton";
import { AnimatedSection } from "@/components/feature/animation/animation-section";
import { getTranslations } from "next-intl/server";

export default async function ExplorePage() {
    const t = await getTranslations("explore");

    return (
        <>
            <Suspense fallback={<ExploreSkeleton />}>
                <div className="grid w-full gap-12">
                    {/* Banner Section */}
                    <section className="bg-white relative lg:h-[32rem] overflow-hidden pd-screen pt-10 lg:pt-0">
                        <ParticlesComponent />
                        <div className="lg:absolute z-10 top-1/2 left-10 lg:left-1/10 lg:-translate-y-1/2 flex flex-col gap-5">
                            <h2 className="flex flex-col gap-2 text-grey-900 text-[2rem] sm:text-[3rem] font-bold leading-[3.25rem] sm:leading-[3.625rem]">
                                <AnimatedSection>
                                    <p>{t("stepInto")}</p>
                                    <span>
                                        {t("with")}
                                        <span className="text-primary-700">
                                            {t("selaMonty")}
                                        </span>
                                    </span>
                                </AnimatedSection>
                            </h2>
                            <AnimatedSection delay={100}>
                                <p className="text-p1">
                                    {t("meaning")}
                                </p>
                            </AnimatedSection>
                            <AnimatedSection delay={200}>
                                <Link href="/museum" className="w-fit">
                                    <Button variant={"outline"} size={"md"}>
                                        {t("buttonEx")}
                                        <ArrowRight
                                            size={24}
                                            className="stroke-primary-700"
                                        />
                                    </Button>
                                </Link>
                            </AnimatedSection>
                        </div>
                        <div className="lg:absolute top-1/2 right-1/2 lg:right-1/10 lg:-translate-y-1/2">
                            <div className="w-4/5 lg:w-96 h-[26rem] lg:h-[32rem] mx-auto">
                                <ViewArtifact src="/artifact/buddha-naga.glb" />
                            </div>
                        </div>
                    </section>

                    <div className="container grid gap-12">
                        {/* Popular Museum Section */}
                        <section className="flex flex-col gap-7 sm:gap-12 w-full pd-screen">
                            <div className="flex w-full items-center justify-between gap-5">
                                <HeadingTitle
                                    titleKey="popularMuseum.title"
                                    highlightKey="popularMuseum.highlight"
                                    namespace="explore"
                                    first={true}
                                />{" "}
                                <Link
                                    href="/museum"
                                    className="w-fit text-primary-700 flex gap-2 group"
                                >
                                    <span className="text-p1 transition-all group-hover:font-bold">
                                        {t("readmore")}
                                    </span>
                                    <ArrowRight
                                        size={24}
                                        className="stroke-primary-700 [&>*]:transition-all group-hover:[&>*]:stroke-2"
                                    />
                                </Link>
                            </div>
                            <div className="grid lg:grid-cols-2 gap-6">
                                <Suspense fallback={<PopularMuseumSkeleton />}>
                                    <PopularMuseum />
                                </Suspense>
                            </div>
                        </section>

                        {/* Museum Event Section */}
                        <section className="flex flex-col gap-7 sm:gap-12 w-full pd-screen">
                            <div className="flex w-full items-center justify-between gap-5">
                                <HeadingTitle
                                    titleKey="museumEvent.title"
                                    highlightKey="museumEvent.highlight"
                                    namespace="explore"
                                    first={true}
                                />
                            </div>
                            <Suspense fallback={<MuseumEventSkeleton />}>
                                <MuseumEventGroup />
                            </Suspense>
                        </section>
                    </div>
                </div>
            </Suspense>
        </>
    );
}
