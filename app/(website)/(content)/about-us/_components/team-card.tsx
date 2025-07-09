import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Github, Send, Facebook } from "lucide-react"
import HeadingTitle from "@/components/feature/label/heading-title"
import { MEMBERS } from "@/constants/members-data"
import Image from "next/image"

export default function TeamCard() {
    function getInitials(name: string): React.ReactNode {
        if (!name) return "";
        const words = name.trim().split(" ");
        if (words.length === 1) {
            return words[0][0]?.toUpperCase() || "";
        }
        return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }

    return (
        <section className="py-16 bg-gray-50">
            <div className="pd-screen container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center space-y-8 mb-12">
                    <HeadingTitle titleKey="ourTeamMember.title" highlightKey="ourTeamMember.highlight"
                        first={true}
                        namespace="aboutUsPage"
                    />
                    <p className="text-lg text-grey-800 font-medium max-w-2xl mx-auto">
                        We&apos;re a passionate group of professionals dedicated to creating amazing experiences and delivering
                        exceptional results for our clients.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="flex flex-wrap items-center justify-center gap-5 md:gap-10">
                    {MEMBERS.map((member) => (
                        <div key={member.id} className="basis-full min-[500px]:basis-75 md:basis-80 h-full group rounded-2xl pb-5 transition-all duration-300 border-0 shadow-lg hover:-translate-y-3 bg-white">
                            {/* Avatar */}
                            <div className="relative h-24 w-full bg-primary-100 rounded-tl-2xl rounded-tr-2xl">
                                <div className="absolute top-0 left-0 w-full h-full">
                                    <Image src={"/images/background/hexagon.svg"} className="rounded-tl-2xl rounded-tr-2xl" fill alt="Hexagon" />
                                </div>
                                <Avatar className="w-24 h-24 mx-auto translate-y-6 border-4 border-white group-hover:border-white transition-colors">
                                    <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                                    <AvatarFallback className="text-lg font-semibold bg-red-50 text-red-600">
                                        {getInitials(member.name || "")}
                                    </AvatarFallback>
                                </Avatar>
                            </div>

                            {/* Member Info */}
                            <div className="mb-4 mt-12 text-center px-4">
                                <h3 className="text-lg font-bold text-grey-900 mb-1">{member.name}</h3>
                                <div className="flex items-center justify-center gap-2 my-5">
                                    {member.roles.map((role, index) => {
                                        return (
                                            <h1
                                                className={`${role === "Project Leader" ||
                                                    role === "Leader-Fronted" ||
                                                    role === "Frontend"
                                                    ? "text-red-700 text-p4 bg-primary-50 px-2"
                                                    : role.includes("Backend")
                                                        ? "text-blue-700 text-p4 bg-light-blue px-2"
                                                        : "text-green-700 text-p4 bg-light-green px-2"
                                                    }  p-1 rounded-lg`}
                                                key={index}
                                            >
                                                {role}
                                            </h1>
                                        );
                                    })}
                                </div>
                                <p className="text-sm text-grey-600 italic h-12">{`"${member.description}"`}</p>
                            </div>


                            {/* Social Media Links */}
                            <div className="flex justify-center gap-2">
                                {member.social.github && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-10 h-10 p-0 border-gray-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600 bg-transparent"
                                        asChild
                                    >
                                        <a href={member.social.github} target="_blank" rel="noopener noreferrer">
                                            <Github className="w-4 h-4" />
                                        </a>
                                    </Button>
                                )}
                                {member.social.telegram && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-10 h-10 p-0 border-gray-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600 bg-transparent"
                                        asChild
                                    >
                                        <a href={member.social.telegram} target="_blank" rel="noopener noreferrer">
                                            <Send className="w-4 h-4" />
                                        </a>
                                    </Button>
                                )}
                                {member.social.facebook && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-10 h-10 p-0 border-gray-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600 bg-transparent"
                                        asChild
                                    >
                                        <a href={member.social.facebook} target="_blank" rel="noopener noreferrer">
                                            <Facebook className="w-4 h-4" />
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
