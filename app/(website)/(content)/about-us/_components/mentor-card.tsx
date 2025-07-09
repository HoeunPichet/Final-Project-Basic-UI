import HeadingTitle from "@/components/feature/label/heading-title";
import { MENTORS } from "@/constants/mentors-data";
import Image from "next/image";
import { FC } from "react";

export const MentorCard: FC = () => {
    return (
        <article className="mt-16 sm:mt-30 px-5 md:px-10">
            <div className="pd-screen container bg-gradient-to-b from-primary-700 via-primary-800 to-primary-800 py-10 md:py-20 rounded-3xl relative overflow-hidden">
                <div className=" absolute left-0 top-0 w-full h-full z-0">
                    <Image src={"/images/background/shiny.svg"} className="w-full h-full" width={1440} height={560} alt="Shiny" priority />
                </div>
                {/* Title Section */}
                <div className="text-center relative z-10">
                    <HeadingTitle
                        titleKey="ourMentors.title"
                        highlightKey="ourMentors.highlight"
                        first={true}
                        namespace="aboutUsPage"
                        isWhite
                    />
                </div>

                {/* Mentor Cards Grid */}
                <section className="mt-10 sm:mt-16 w-full flex flex-wrap xl:flex-nowrap justify-center gap-5 sm:gap-8 xl:gap-12 relative z-10">
                    {MENTORS.map((item, index) => (
                        <div
                            key={index}
                            className="group basis-75 md:basis-80 transition-all duration-700 hover:scale-105 relative"
                        >
                            {/* Main Card */}
                            <div className="relative bg-white rounded-2xl p-3 md:p-8 shadow-2xl hover:shadow-3xl transition-all duration-700 backdrop-blur-sm border border-white/20 overflow-hidden">
                                {/* Card Background Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-primary-50/30 opacity-90"></div>

                                {/* Mentor Badge */}
                                <div className="absolute -top-1 -left-1 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500">
                                    MENTOR
                                </div>

                                {/* Avatar Container */}
                                <div className="relative z-10 flex justify-center mb-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-300 rounded-xl blur-md opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                                        <Image
                                            src={item.image}
                                            className="relative w-32 h-32 rounded-xl border-4 border-white shadow-xl object-cover"
                                            width={128}
                                            height={128}
                                            alt={item.name}
                                            priority
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="relative z-10 text-center space-y-4">
                                    <h2 className="text-2xl font-bold text-grey-900">
                                        {item.name}
                                    </h2>

                                    <div className="inline-flex items-center justify-center bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                                        {item.position}
                                    </div>

                                    <p className="text-grey-700 leading-relaxed font-medium italic">
                                        {`"${item.description}"`}
                                    </p>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute top-4 right-4 w-12 h-12 bg-primary-100 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute bottom-4 left-4 w-8 h-8 bg-primary-200 rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                            </div>
                        </div>
                    ))}
                </section>
            </div>
        </article>
    );
};
