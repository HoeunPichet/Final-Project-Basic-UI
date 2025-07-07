import HeadingTitle from "@/components/feature/label/heading-title";
import { MENTORS } from "@/constants/mentors-data";
import Image from "next/image";
import { FC } from "react";

export const MentorCard: FC = () => {

    return (
        <article className="mt-32">
            {/* Our Highlight */}
            <div className="pd-screen text-center" >
                <HeadingTitle titleKey="ourMentors.title" highlightKey="ourMentors.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>

            <section className="pd-screen container mt-16 w-full flex flex-wrap xl:flex-nowrap justify-center gap-y-12 sm:gap-y-18 gap-x-12">
                {MENTORS.map((item, index) => {

                    return (
                        <div key={index} className={"basis-80 lg:basis-85 mr-6 transition-all hover:scale-110 duration-500 relative h-full p-8 flex flex-col justify-center gap-3 shadow-sm bg-primary-800"}>
                            <div className="absolute -right-6 top-2 w-6 h-full skew-y-32 border-t-2 border-r-2 border-primary-800 border-b-2 border-b-grey-200 border-t-grey-200 bg-primary-50 flex items-center justify-center gap-1">
                                <div className="w-px h-full bg-grey-200"></div>
                                <div className="w-px h-4/5 bg-grey-200"></div>
                                <div className="w-px h-full bg-grey-200"></div>
                                <div className="w-px h-3/5 bg-grey-200"></div>
                                <div className="w-px h-9/10 bg-grey-200"></div>
                            </div>
                            <div className="absolute -bottom-4 left-[13.5px] w-[calc(100%_-_1.5px)] h-4 border-l-4 border-b-2 border-primary-800 skew-x-58 bg-primary-50 flex flex-col items-center justify-center gap-1">
                                <div className="h-px w-full bg-grey-200"></div>
                                <div className="h-px w-4/5 bg-grey-200"></div>
                                <div className="h-px w-full bg-grey-200"></div>
                            </div>
                            <div className={"absolute top-0 left-0 w-8 h-full flex items-center justify-center bg-primary-900"}>
                                <p className="text-white -rotate-90 font-bold whitespace-nowrap">MENTOR BOOK</p>
                            </div>
                            {/* Avatar */}
                            <div className="flex-shrink-0 mx-auto" >
                                <Image src={item.image} className="w-40 h-40 rounded-lg" width={160} height={160} alt={item.name} priority />
                            </div>
                            {/* Name and Title */}
                            <div className="grid px-5 gap-0">
                                <h2 className="text-h5 text-white text-center">
                                    {item.name}
                                </h2>
                                <p className="text-primary-400 text-s1 mt-2 text-center">
                                    {item.position}
                                </p>
                                <p className="mt-5 text-p1 text-grey-100 text-center">{item.description}</p>
                            </div>
                        </div>
                    )
                })}
            </section>
        </article >
    );
};
