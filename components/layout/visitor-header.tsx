/* eslint-disable @typescript-eslint/no-explicit-any */

import { Facebook, SmsTracking } from "iconsax-reactjs";
import React, { FC } from "react";
import { SwitchLanguage } from "@/components/feature/button/switch-language";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { SearchInput } from "../feature/input/search-input";
import { VisitorDrawer } from "./visitor-drawer";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { NavbarItems } from "./navbar-items";
import { auth } from "@/auth";


interface VisitorHeaderProps {
    sticky?: boolean;
}

export const VisitorHeader: FC<VisitorHeaderProps> = async ({ sticky = false }) => {
    const session = await auth();
     console.log(session?.user?.image)  
    return (
        <>
            <header className={`bg-primary-700 ${sticky ? "sticky top-0 z-50" : ""}`}>
                <article className="container h-10 flex items-center w-full justify-between pd-screen">
                    <div className="flex items-center gap-3">
                        <Facebook color="#ffffff" size={24} />
                        <SmsTracking color="#ffffff" size={24} />
                    </div>
                    <div className="flex items-center gap-4">

                        <SwitchLanguage color={"text-white"} />
                    </div>
                </article>
                <div className="bg-white w-full">
                    <div className="container h-24 flex items-center justify-between pd-screen">
                        <Link href={"/"} className="cursor-pointer">
                            <Image
                                src={"/logo.svg"}
                                width={70}
                                height={68}
                                alt="Logo"
                            />
                        </Link>
                        <section className="flex items-center gap-20">
                            <SearchInput />
                            <NavbarItems />
                            {
                                session ? (
                                    <>
                                        <div className="flex gap-8 items-center">
                                            <div className="relative w-fit pt-1">
                                                <VisitorDrawer />
                                            </div>

                                            <div className="relative group">
                                                <Link href={"/profile"}>
                                                    <div className="flex items-center gap-2 rounded-full pr-3  bg-[#F3F3F3] hover:bg-gray-200 transition-colors">
                                                        {
                                                           
                                                            session?.user?.image ? <Avatar>
                                                                <AvatarImage
                                                                    src={session?.user?.image}
                                                                    alt={session?.user.name || "@shadcn"}
                                                                    className="w-10 h-10 object-cover rounded-full"
                                                                />
                                                            </Avatar> : <Avatar>
                                                                <AvatarImage
                                                                    src="https://github.com/shadcn.png"
                                                                    alt="@shadcn"
                                                                    className="w-10 h-10 object-cover rounded-full"
                                                                />
                                                            </Avatar>
                                                            
                                                        }

                                                        <h6 className="text-btn-sm">{(session?.user as any)?.payload?.user?.fullName ||
                                                            session?.user?.name }</h6>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="flex gap-5">
                                            <Link href={"/register"}>
                                                <Button size={"md"} className="w-26" variant={"outline"}>
                                                    Sign up
                                                </Button>
                                            </Link>
                                            <Link href={"/login"}>
                                                <Button size={"md"} className="w-26">
                                                    Login
                                                </Button>
                                            </Link>
                                        </div>
                                    </>
                                )
                            }
                        </section>
                    </div>
                </div>
            </header>
        </>
    );
};