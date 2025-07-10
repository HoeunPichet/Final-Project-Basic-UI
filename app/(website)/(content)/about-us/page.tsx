import { JSX } from "react";
import { MentorCard } from "./_components/mentor-card";
import { Metadata } from "next";
import { Mission } from "./_components/mission";
import { Vision } from "./_components/vision";
import { Strategy } from "./_components/strategy";
import TeamCard from "./_components/team-card";
import { FewWord } from "./_components/few-word";
import { Banner } from "./_components/banner";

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
    return (
        <>
            {/* Banner Section */}
            <Banner />

            {/* About us */}
            <FewWord />

            {/* Our Mission */}
            <Mission />

            {/* Our Vision */}
            <Vision />

            {/* Our Strategy */}
            <Strategy />

            {/* <div className="pd-screen container mt-20 flex gap-5 ">
                <div className=" border-l-10 border-red-700  py-12" />
                <div className="flex flex-col justify-center items-center gap-y-8">
                    <h1 className="font-bold text-h4">
                        KSHRD <br />
                        <br />
                        ACTIVITY
                    </h1>
                </div>
            </div> */}

            {/* KSHRD Activity */}
            {/* <section className="pd-screen container mt-10 grid grid-cols-12 grid-rows-8 gap-8">
                <Image src={"/images/korea.jpg"} className="col-span-5 row-span-8 object-cover rounded-md w-full h-[24rem]" width={533} height={500} alt="Korea" />
                <Image src={"/images/sem.jpg"} className="col-span-4 row-span-8 object-cover rounded-md w-full h-[24rem]" width={533} height={500} alt="Korea" />
                <Image src={"/images/football.jpg"} className="col-span-3 row-span-8 object-cover rounded-md w-full h-[24rem]" width={312} height={412} alt="Korea" />
                <Image src={"/images/cher.jpg"} className="col-span-5 row-span-4 object-cover rounded-md w-full h-[24rem]" width={533} height={355} alt="Korea" />
                <Image src={"/images/madam.jpg"} className="col-span-4 row-span-6 object-cover rounded-md w-full h-[37rem]" width={443} height={681} alt="Korea" />
                <Image src={"/images/kru.jpg"} className="col-span-3 row-span-6 object-cover rounded-md w-full h-[37rem]" width={312} height={1107} alt="Korea" />
                <Image src={"/images/kshrd.jpg"} className="col-span-5 row-span-4 object-cover rounded-md w-full h-[24rem]" width={551} height={367} alt="Korea" />
                <Image src={"/images/group.jpg"} className="col-span-7 row-span-6 object-cover rounded-md w-full h-[37rem]" width={774} height={458} alt="Korea" />
                <Image src={"/images/member.jpg"} className="col-span-5 row-span-4 object-cover rounded-md w-full h-[24rem]" width={551} height={350} alt="Korea" />
            </section> */}

            {/* Our Highlight */}
            <MentorCard />

            {/* Team Member Card */}
            <TeamCard />
        </>
    );
}
