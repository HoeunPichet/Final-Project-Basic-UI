import HeadingTitle from "@/components/feature/label/heading-title";
import { JSX } from "react";
import MentorCard from "./_components/mentor-card";
import { MENTORS } from "@/constants/mentors-data";
import MemberCard from "./_components/member-card";
import { MEMBERS } from "@/constants/members-data";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Metadata } from "next";

const siteUrl = process.env.SITE_URL || "";
export const metadata: Metadata = {
    title: "About Us",
    description: "Learn more about SelaMonty's mission, team, and history.",
    keywords: ["SelaMonty", "About", "Team", "Mission"],
    openGraph: {
        title: "About Us",
        description: "Explore who we are and what we do.",
        url: `${siteUrl}/about-us`,
        siteName: "SelaMonty",
        images: [
            {
                url: `${siteUrl}/images/korean_team.jpg`,
                width: 1200,
                height: 630,
                alt: "About SelaMonty",
            },
        ],
        type: "website",
    },
};

export default function AboutUsPage(): JSX.Element {
    const t = useTranslations("aboutUsPage")
    return (
        <>
            {/* Banner Section */}
            <section className="w-full relative">
                <Image src={"/images/us.jpg"} className="w-full h-[33rem] object-cover" width={1440} height={534} alt="BTB Member" />
                <div className="absolute top-0 left-0 bg-black/40 w-full h-full flex justify-center items-center">
                    <div className="grid gap-5 text-center">
                        <h1 className="text-white text-h2 drop-shadow-600">{t("btbClass")}</h1>
                        <div className="w-28 h-1 bg-yellow-600 rounded-full mx-auto"></div>
                        <p className="text-white text-2xl italic text-h4 !font-normal drop-shadow-600">
                            <q>{t("p1")} <br></br>{t("p2")}</q>
                        </p>
                        <div className="bg-white/30 border-2 w-fit px-5 py-2 drop-shadow-600 mx-auto rounded-full text-s2 border-white text-white">
                            {t("class")}
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="pd-screen container mt-20 gap-8 grid grid-cols-12 ">
                <div className="col-span-4 rounded-md bg-grey-100">
                    <Image src={"/images/korean_team.jpg"} className="object-cover h-96 w-full rounded-md" width={459} height={459} alt="BTB Team" />
                </div>
                <div className="col-span-8">
                    <div className="text-justify">
                        <h1 className="font-bold text-h2 text-grey-900">
                            {t("heading")}
                        </h1>
                        <div className="w-47.5 h-1 bg-red-700 rounded-full mb-5"></div>
                        <p className="text-p1 text-justify">
                            {t("para1")}
                            <br></br>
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
            </section>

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
            </section >

            {/* Our Vision Title */}
            <div className="pd-screen container mt-20 text-center" >
                <HeadingTitle titleKey="ourVision.title" highlightKey="ourVision.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>
            {/* Our Vision Section */}
            <section className="pd-screen container mt-20 grid grid-cols-5">
                <div
                    className="col-span-2   bg-no-repeat  "
                    style={{
                        backgroundImage: "url('./images/vision2.jpg')",
                        backgroundSize: "contain",
                    }}
                ></div>
                <div className=" border-r-10 border-red-700 px-15 py-20 col-span-3">
                    <div className="flex gap-x-5 items-center">
                        <div
                            className="bg-black h-[55px]  w-[56px]"
                            style={{
                                backgroundImage: "url('./images/vision1.jpg')",
                            }}
                        ></div>
                        <h1>
                            <span className="text-red-700 text-h4">
                                {t("goal4")}
                            </span>
                            <span className="text-h6 text-grey-900">
                                {t("desc4")}
                            </span>
                        </h1>
                    </div>
                    <div className="flex gap-x-5 mt-10 items-center">
                        <div
                            className="bg-black h-[55px]  w-[56px]"
                            style={{
                                backgroundImage: "url('./images/vision1.jpg')",
                            }}
                        ></div>
                        <h1>
                            <span className="text-red-700 text-h4">
                                {t("goal5")}
                            </span>
                            <span className="text-h6 text-grey-900">
                                {t("desc5")}

                            </span>
                        </h1>
                    </div>
                    <div className="flex gap-x-5 mt-10 items-center">
                        <div
                            className="bg-black h-[55px]  w-[56px]"
                            style={{
                                backgroundImage: "url('./images/vision1.jpg')",
                            }}
                        ></div>
                        <h1>
                            <span className="text-red-700 text-h4">
                                {t("goal6")}

                            </span>
                            <span className="text-h6 text-grey-900">
                                {t("desc6")}

                            </span>
                        </h1>
                    </div>
                </div>
            </section>
            <div className="pd-screen container mt-20 flex gap-5 ">
                <div className=" border-l-10 border-red-700  py-12" />
                <div className="flex flex-col justify-center items-center gap-y-8">
                    <h1 className="font-bold text-h4">
                        KSHRD <br />
                        <br />
                        ACTIVITY
                    </h1>
                </div>
            </div>

            {/* KSHRD Activity */}
            <section className="pd-screen container mt-10 grid grid-cols-12 grid-rows-8 gap-8">
                <Image src={"/images/korea.jpg"} className="col-span-5 row-span-8 object-cover rounded-md w-full h-[24rem]" width={533} height={500} alt="Korea" />
                <Image src={"/images/sem.jpg"} className="col-span-4 row-span-8 object-cover rounded-md w-full h-[24rem]" width={533} height={500} alt="Korea" />
                <Image src={"/images/football.jpg"} className="col-span-3 row-span-8 object-cover rounded-md w-full h-[24rem]" width={312} height={412} alt="Korea" />
                <Image src={"/images/cher.jpg"} className="col-span-5 row-span-4 object-cover rounded-md w-full h-[24rem]" width={533} height={355} alt="Korea" />
                <Image src={"/images/madam.jpg"} className="col-span-4 row-span-6 object-cover rounded-md w-full h-[37rem]" width={443} height={681} alt="Korea" />
                <Image src={"/images/kru.jpg"} className="col-span-3 row-span-6 object-cover rounded-md w-full h-[37rem]" width={312} height={1107} alt="Korea" />
                <Image src={"/images/kshrd.jpg"} className="col-span-5 row-span-4 object-cover rounded-md w-full h-[24rem]" width={551} height={367} alt="Korea" />
                <Image src={"/images/group.jpg"} className="col-span-7 row-span-6 object-cover rounded-md w-full h-[37rem]" width={774} height={458} alt="Korea" />
                <Image src={"/images/member.jpg"} className="col-span-5 row-span-4 object-cover rounded-md w-full h-[24rem]" width={551} height={350} alt="Korea" />
            </section>

            <div className="pd-screen  mt-20 text-center">
                <HeadingTitle titleKey="ourStrategy.title" highlightKey="ourStrategy.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>
            <div className="mt-10">
                <h1 className="text-center text-h6 text-grey-900">
                    {t("approach")}
                </h1>
                <div className="pd-screen container mt-10">
                    <div>
                        <div className="flex items-center mt-10 gap-2">
                            <span className="text-s1 text-white bg-red-700 rounded-full w-10 h-10 flex items-center justify-center">
                                1
                            </span>
                            <div></div>
                            <h1 className="text-red-700 text-h4">
                                {t("header1")}
                            </h1>
                        </div>
                        <h1 className="pd-screen ml-4 text-h6 text-grey-900">
                            {t("title1")}
                        </h1>
                    </div>
                    <div>
                        <div className="flex items-center mt-10 gap-2">
                            <span className="text-s1 text-white bg-red-700 rounded-full w-10 h-10 flex items-center justify-center">
                                2
                            </span>
                            <div></div>
                            <h1 className="text-red-700 text-h4">
                                {t("header2")}

                            </h1>
                        </div>
                        <h1 className="pd-screen ml-4 text-h6 text-grey-900">
                            {t("title2")}

                        </h1>
                    </div>
                    <div>
                        <div className="flex items-center mt-10 gap-2">
                            <span className="text-s1 text-white bg-red-700 rounded-full w-10 h-10 flex items-center justify-center">
                                3
                            </span>
                            <div></div>
                            <h1 className="text-red-700 text-h4">
                                {t("header3")}

                            </h1>
                        </div>
                        <h1 className="pd-screen ml-4 text-h6 text-grey-900">
                            {t("title3")}

                        </h1>
                    </div>
                </div>
            </div>
            <div className="pd-screen  mt-20 text-center">
                <HeadingTitle titleKey="ourMentors.title" highlightKey="ourMentors.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>

            <section className="pd-screen container mt-20 w-full  grid grid-cols-2 gap-8">
                {MENTORS.map((data, index) => (
                    <div
                        key={data.id}
                        className={
                            MENTORS.length % 2 !== 0 &&
                                index === MENTORS.length - 1
                                ? "col-span-2 flex justify-center"
                                : ""
                        }
                    >
                        <MentorCard
                            name={data.name}
                            position={data.position}
                            image={data.image}
                            description={data.description || ""}
                            id={data.id}
                        />
                    </div>
                ))}
            </section>

            <div className="pd-screen mt-20 text-center">
                <HeadingTitle titleKey="ourTeamMember.title" highlightKey="ourTeamMember.highlight"
                    first={true}
                    namespace="aboutUsPage"
                />
            </div>
            <section className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full pd-screen container gap-8">
                {MEMBERS.map((data) => (
                    <div
                        key={data.id}
                        className="">
                        <MemberCard
                            name={data.name}
                            roles={data.roles}
                            image={data.image}
                            description={data.description || ""}
                            id={data.id}
                        />
                    </div>
                ))}
            </section>
        </>
    );
}
