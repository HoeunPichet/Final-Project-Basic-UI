import HeadingTitle from "@/components/feature/label/heading-title";
import { Button } from "@/components/ui/button";
import { JSX } from "react";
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
                            <p className="text-white mb-5 text-2xl   ">
                                "Coming Together is a beginning. Keeping
                                together is <br></br>
                                progress. Working together is success"
                            </p>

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
            <section className="pd-screen mt-20 grid grid-cols-5 gap-5 bg-amber-400 ">
                <div className=" bg-pink-400 border-l-10 border-red-700 px-15 py-20 col-span-3">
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

                <div className="col-span-2  bg-blue-400  "></div>
            </section>
        </>
    );
}
