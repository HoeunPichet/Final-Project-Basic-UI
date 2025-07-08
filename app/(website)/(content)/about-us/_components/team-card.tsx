import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Github, Send, Facebook } from "lucide-react"
import HeadingTitle from "@/components/feature/label/heading-title"

interface TeamMember {
    id: number
    name: string
    position: string
    slogan: string
    avatar: string
    social: {
        github?: string
        telegram?: string
        facebook?: string
    }
}

const teamMembers: TeamMember[] = [
    {
        id: 1,
        name: "Alex Johnson",
        position: "Lead Developer",
        slogan: "Code is poetry in motion",
        avatar: "/placeholder.svg?height=120&width=120",
        social: {
            github: "https://github.com/alexjohnson",
            telegram: "https://t.me/alexjohnson",
            facebook: "https://facebook.com/alexjohnson",
        },
    },
    {
        id: 2,
        name: "Sarah Chen",
        position: "UI/UX Designer",
        slogan: "Design with purpose, create with passion",
        avatar: "/placeholder.svg?height=120&width=120",
        social: {
            github: "https://github.com/sarahchen",
            telegram: "https://t.me/sarahchen",
            facebook: "https://facebook.com/sarahchen",
        },
    },
    {
        id: 3,
        name: "Mike Rodriguez",
        position: "Backend Engineer",
        slogan: "Building scalable solutions",
        avatar: "/placeholder.svg?height=120&width=120",
        social: {
            github: "https://github.com/mikerodriguez",
            telegram: "https://t.me/mikerodriguez",
            facebook: "https://facebook.com/mikerodriguez",
        },
    },
    {
        id: 4,
        name: "Emily Davis",
        position: "Product Manager",
        slogan: "Turning ideas into reality",
        avatar: "/placeholder.svg?height=120&width=120",
        social: {
            github: "https://github.com/emilydavis",
            telegram: "https://t.me/emilydavis",
            facebook: "https://facebook.com/emilydavis",
        },
    },
    {
        id: 5,
        name: "David Kim",
        position: "DevOps Engineer",
        slogan: "Automating the future",
        avatar: "/placeholder.svg?height=120&width=120",
        social: {
            github: "https://github.com/davidkim",
            telegram: "https://t.me/davidkim",
            facebook: "https://facebook.com/davidkim",
        },
    },
    {
        id: 6,
        name: "Lisa Wang",
        position: "QA Engineer",
        slogan: "Quality is not an accident",
        avatar: "/placeholder.svg?height=120&width=120",
        social: {
            github: "https://github.com/lisawang",
            telegram: "https://t.me/lisawang",
            facebook: "https://facebook.com/lisawang",
        },
    },
]

function TeamMemberCard({ member }: { member: TeamMember }) {
    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
    }

    return (
        <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white">
            <CardContent className="p-6 text-center">
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                    <Avatar className="w-20 h-20 border-4 border-red-100 group-hover:border-red-200 transition-colors">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="text-lg font-semibold bg-red-50 text-red-600">
                            {getInitials(member.name)}
                        </AvatarFallback>
                    </Avatar>
                </div>

                {/* Member Info */}
                <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-red-600 font-medium mb-2">{member.position}</p>
                    <p className="text-sm text-gray-600 italic">{`"${member.slogan}"`}</p>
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
            </CardContent>
        </Card>
    )
}

export default function TeamCard() {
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member) => (
                        <TeamMemberCard key={member.id} member={member} />
                    ))}
                </div>
            </div>
        </section>
    )
}
