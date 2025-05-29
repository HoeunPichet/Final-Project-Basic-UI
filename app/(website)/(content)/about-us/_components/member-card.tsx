import React from "react";
import Image from "next/image";
export interface MemberCardProps {
    id: number;
    name: string;
    role1: string;
    role2: string;
    role3: string;
    image: string;
    description: string;
}
const MemberCard = ({
    name,
    role1,
    role2,
    role3,
    image,
    description,
}: MemberCardProps) => {
    return (
        <div className="bg-gray-50 shadow-md h-[435px] w-[380px] rounded-2xl flex flex-col items-center justify-center relative">
            <div>
                <Image
                    src={`/images/${image}`}
                    alt="profile"
                    width={200}
                    height={150}
                    className="rounded-full object-contain p-2"
                    style={{ width: "200px", height: "150px" }}
                />
            </div>

            <h1 className="text-grey-900 text-xl mt-5 font-semibold">{name}</h1>

            <div className="flex gap-2 mt-5">
                <h1 className="text-red-700 bg-red-200 p-1 rounded-lg">
                    {role1}
                </h1>
                <h1 className="text-blue-700 bg-blue-200 p-1 rounded-lg">
                    {role2}
                </h1>
                <h1 className="text-green-700 bg-green-200 p-1 rounded-lg">
                    {role3}
                </h1>
            </div>

            <h1 className="text-grey-800 justify-center px-12 mt-5 text-center">
                {description}
            </h1>

            <div className="flex gap-3 mt-5">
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
    );
};

export default MemberCard;
