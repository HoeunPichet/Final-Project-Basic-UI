type MentorCardProps = {
    id: number;
    name: string;
    position: string;
    image: string;
    description: string;
};

export const MENTORS: MentorCardProps[] = [
    {
        id: 1,
        name: "Vong Yuoyi",
        position: "Full-Stack Developer",
        image: "/images/cher-yuoyi.jpg",
        description:
            "First version might not be good but at least we have started.",
    },

    {
        id: 2,
        name: "Meng Chantha",
        position: "Full-Stack Developer",
        image: "/images/cher-chantha.jpg",
        description:
            "People can talk about your life but they can't design your life.",
    },
    {
        id: 3,
        name: "Sovann Lyna",
        position: "Full-Stack Developer",
        image: "/images/cher-lyna.jpg",
        description: "Everyone is different. I love NextJS but you might not.",
    },
];
