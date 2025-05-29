import HeadingTitle from "@/components/feature/label/heading-title";
import { Button } from "@/components/ui/button";
import { JSX } from "react";
import MentorCard from "./_components/mentor-card";
import Image from "next/image";
import { MENTORS } from "@/constants/mentors-data";
export default function AboutUsPage(): JSX.Element {
    return (
        <>
            <main>
                <div
                    className="w-full h-[534px]  bg-center bg-cover bg-no-repeat flex justify-center items-center"
                    style={{
                        backgroundImage: "url('./images/us.jpg')",
                    }}
                >
                    <div className="bg-black/40 w-full h-[534px] flex justify-center items-center  ">
                        <div className="text-center ">
                            <h1 className="text-white font-bold text-3xl mb-5">
                                BTB CLASS MEMBER
                            </h1>
                            <div className="w-28 h-1 bg-yellow-600 rounded-full mx-auto mb-5"></div>
                            <i>
                                <p className="text-white mb-5 text-2xl   ">
                                    "Coming Together is a beginning. Keeping
                                    together is <br></br>
                                    progress. Working together is success"
                                </p>
                            </i>

                            <Button className="bg-gray-100/30  border rounded-2xl border-white text-white font-medium">
                                Class of 2025
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <section className="pd-screen mt-20 gap-8 grid grid-cols-12 ">
                <div
                    className="col-span-4 h-[500px] rounded-md bg-green-400 bg-cover bg-no-repeat bg-center"
                    style={{
                        backgroundImage: "url('./images/korean_team.jpg')",
                    }}
                ></div>
                <div className="col-span-8 ">
                    <div className="text-justify">
                        <h1 className="font-bold text-3xl">
                            A Few Worlds About Us
                        </h1>
                        <div className="w-47.5 h-1 bg-red-700 rounded-full mb-5"></div>
                        <p>
                            Selamoniy is an innovative digital platform created
                            to bring together museums and cultural experiences
                            from around the <br></br> world in one accessible
                            space. Our mission is to help people explore and
                            appreciate the richness of global history, art,
                            <br></br> and heritage, no matter where they are.
                        </p>
                        <p>
                            The project is developed by a dedicated team of
                            seven, passionate members, supported and mentored by
                            three <br></br> experienced instructors from the
                            Korea Software HRD Center (KSHRD). Together, we aim
                            to bridge the gap between <br></br> cultural
                            institutions and curious minds by providing a
                            centralized hub where users can discover treasures,
                            learn about<br></br> different cultures, and deepen
                            their understanding of the world's diverse
                            civilizations.{" "}
                        </p>
                        <p>
                            At Selamoniy, we believe that museums are more than
                            just buildings; they are windows into the past,
                            present, and future <br></br> of humanity. Through
                            our platform, visitors can explore museum profiles,
                            view cultural highlights, and gain insights into{" "}
                            <br></br> traditions and innovations across
                            continents.
                        </p>
                        <p>
                            Whether you're planning a visit, conducting
                            research, or simply exploring out of curiosity,
                            Selamoniy is your gateway to <br></br> the world's
                            culture.
                        </p>
                    </div>
                </div>
            </section>
            <div className="pd-screen mt-20 text-center">
                <HeadingTitle title="OUR" highlight="MISSION" />
            </div>
            <section className="pd-screen mt-20 grid grid-cols-5 gap-5  ">
                <div className=" border-l-10 border-red-700 px-15 py-20 col-span-3">
                    <div className="flex gap-x-5 items-center">
                        <div
                            className="bg-black h-[55px]  w-[56px]"
                            style={{
                                backgroundImage:
                                    "url('./images/mission-small.jpg')",
                            }}
                        ></div>
                        <h1>
                            <span className="text-red-700 font-bold">
                                Global Reach{" "}
                            </span>
                            : Showcasing museums from every corner of the world{" "}
                        </h1>
                    </div>
                    <div className="flex gap-x-5 mt-10 items-center">
                        <div
                            className="bg-black h-[55px]  w-[56px]"
                            style={{
                                backgroundImage:
                                    "url('./images/mission-small.jpg')",
                            }}
                        ></div>
                        <h1>
                            <span className="text-red-700 font-bold">
                                Knowledge{" "}
                            </span>
                            : Verified information you can trust.{" "}
                        </h1>
                    </div>
                    <div className="flex gap-x-5 mt-10 items-center">
                        <div
                            className="bg-black h-[55px]  w-[56px]"
                            style={{
                                backgroundImage:
                                    "url('./images/mission-small.jpg')",
                            }}
                        ></div>
                        <h1>
                            <span className="text-red-700 font-bold">
                                Stewardship{" "}
                            </span>
                            : Supporting museums through visibility{" "}
                        </h1>
                    </div>
                </div>

                <div
                    className="col-span-2   bg-no-repeat bg-right "
                    style={{
                        backgroundImage: "url('./images/mission.jpg')",
                        backgroundSize: "contain",
                    }}
                ></div>
            </section>
            <div className="pd-screen mt-20 text-center">
                <HeadingTitle title="OUR" highlight="VISION" />
            </div>
            <section className="pd-screen mt-20 grid grid-cols-5   ">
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
                            <span className="text-red-700 font-bold">
                                Global Reach{" "}
                            </span>
                            : Showcasing museums from every corner of the world{" "}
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
                            <span className="text-red-700 font-bold">
                                Knowledge{" "}
                            </span>
                            : Verified information you can trust.{" "}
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
                            <span className="text-red-700 font-bold">
                                Stewardship{" "}
                            </span>
                            : Supporting museums through visibility{" "}
                        </h1>
                    </div>
                </div>
            </section>
            <div className="pd-screen mt-20 flex gap-5 ">
                <div className=" border-l-10 border-red-700  py-12" />
                <div className="flex flex-col justify-center items-center gap-y-8">
                    <h1 className="font-bold text-lg">
                        KSHRD <br />
                        <br />
                        ACTIVITY
                    </h1>
                </div>
            </div>

            <section className="pd-screen mt-10 grid grid-cols-12 gap-4">
                {/* Row 1 */}
                <div
                    className="col-span-5  h-[400px] rounded-lg  flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-cover bg-center"
                    style={{
                        backgroundImage: "url('./images/korea.jpg')",
                    }}
                ></div>
                <div
                    className="col-span-4  h-[400px] rounded-lg  flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/sem.jpg')",
                    }}
                ></div>
                <div
                    className="col-span-3  h-[400px] rounded-lg flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/football.jpg')",
                    }}
                ></div>

                {/* Row 2 */}
                <div
                    className="col-span-5  h-[400px] rounded-lg flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/cher.jpg')",
                    }}
                ></div>
                <div
                    className="col-span-4 h-[680px] rounded-lg flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/madam.jpg')",
                    }}
                ></div>
                <div
                    className="col-span-3  h-[680px] rounded-lg  flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/kru.jpg')",
                    }}
                ></div>

                {/* Row 3 */}
                <div
                    className="col-span-5 mt-[-280px]  h-[400px] rounded-lg  flex items-center justify-center text-black font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/kshrd.jpg')",
                    }}
                ></div>
                <div
                    className="col-span-7 h-[600px] rounded-lg  flex items-center justify-center text-white font-bold text-lg bg-no-repeat bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/group.jpg')",
                    }}
                ></div>

                {/* Row 4 */}
                <div
                    className="col-span-5 mt-[-480px]  h-[460px] rounded-lg  flex items-center justify-center text-white font-bold text-lg bg-no-repeat  bg-contain bg-center"
                    style={{
                        backgroundImage: "url('./images/member.jpg')",
                    }}
                ></div>
            </section>
            <div className="pd-screen mt-20 text-center">
                <HeadingTitle title="OUR" highlight="STRATEGY" />
            </div>
            <div className="mt-10">
                <h1 className="text-center ">
                    Our approach combines rigorous research, technological
                    innovation, and museum partnerships to create the definitive
                    museum resource:
                </h1>
                <div className="pd-screen mt-10">
                    <div>
                        <div className="flex items-center mt-10 gap-2">
                            <span className="font-bold text-2xl text-white bg-red-700 rounded-full w-10 h-10 flex items-center justify-center">
                                1
                            </span>
                            <div></div>
                            <h1 className="text-red-700 font-bold">
                                {" "}
                                Comprehensive Coverage
                            </h1>
                        </div>
                        <h1 className="pd-screen ml-4">
                            We're methodically documenting every museum
                            worldwide, from major institutions to niche
                            collections, ensuring no cultural gem goes
                            undiscovered.
                        </h1>
                    </div>
                    <div>
                        <div className="flex items-center mt-10 gap-2">
                            <span className="font-bold text-2xl text-white bg-red-700 rounded-full w-10 h-10 flex items-center justify-center">
                                2
                            </span>
                            <div></div>
                            <h1 className="text-red-700 font-bold">
                                {" "}
                                Comprehensive Coverage
                            </h1>
                        </div>
                        <h1 className="pd-screen ml-4">
                            We work directly with museums to ensure information
                            is accurate and presentations reflect each
                            institution's unique character and mission.
                        </h1>
                    </div>
                    <div>
                        <div className="flex items-center mt-10 gap-2">
                            <span className="font-bold text-2xl text-white bg-red-700 rounded-full w-10 h-10 flex items-center justify-center">
                                3
                            </span>
                            <div></div>
                            <h1 className="text-red-700 font-bold">
                                {" "}
                                Comprehensive Coverage
                            </h1>
                        </div>
                        <h1 className="pd-screen ml-4">
                            Every feature is developed based on extensive
                            visitor research, making cultural trip planning
                            effortless and enjoyable.
                        </h1>
                    </div>
                </div>
            </div>
            <div className="pd-screen mt-20 text-center">
                <HeadingTitle title="OUR" highlight="MENTORS" />
            </div>

            <section className="pd-screen mt-20 w-full  grid grid-cols-2 gap-8">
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
                <HeadingTitle title="OUR" highlight="TEAM MEMBER" />
            </div>
            <section className="pd-screen mt-20 bg-red-300 p-2 ">
<div className="bg-gray-50 shadow-md h-[435px] w-[380px] rounded-2xl flex flex-col items-center justify-center relative">
  
        {/* <div className=" bg-blue-300 rounded-full"> */}
            <div>
                <Image
                    src="/images/smey1.png"
                    alt="profile"
                    width={100}
                    height={100}
                    className="rounded-full object-contain p-2"
                    style={{ width: "200px", height: "150px" }}
                />
            </div>
        {/* </div> */}
 

    <h1 className="text-grey-900 text-xl mt-5 font-semibold">Deap ReakSmey</h1>

    <div className="flex gap-2 mt-5">
        <h1 className="text-primary-700 text-p4 bg-red-200 p-1 rounded-lg">Project Leader</h1>
        <h1 className="text-blue text-p4 bg-light-blue p-1 rounded-lg">Backend</h1>
        <h1 className="text-green text-p4 bg-light-green p-1 rounded-lg">UX/UI</h1>
    </div>

    <h1 className="text-grey-800 justify-center mt-5 text-center">
        Why do Java developers wear glasses?
        <br /> Because they can't C#{" "}
    </h1>

    <div className="flex gap-2 mt-5">
        <a
            href="#"
            className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-blue-100 transition-colors bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://i.pinimg.com/736x/5b/b0/f7/5bb0f73a7b3e0f976acad614a42e5040.jpg')",
            }}
        ></a>
        <a
            href="#"
            className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-blue-100 transition-colors bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://i.pinimg.com/736x/ec/3a/60/ec3a60c8c6539a07eb70b52f6737ea6e.jpg')",
            }}
        ></a>
        <a
            href="#"
            className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-blue-100 transition-colors bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://i.pinimg.com/736x/91/aa/f5/91aaf51ae3b6b52f73b2407383620bff.jpg')",
            }}
        ></a>
    </div>
</div>

            </section>
          
        </>
    );
}
