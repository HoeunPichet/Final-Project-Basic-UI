import { AuthHeader } from "@/components/layout/auth-header";
import Image from "next/image";
import { JSX } from "react";
import { ForgotPasswordForm } from "../_components/forgotpassword";
import { ArrowLeft2, Back } from "iconsax-reactjs";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function (): JSX.Element {
    return (
        <>
            <div className="relative w-full min-h-screen p-6 flex items-center justify-between">
                <AuthHeader />
                <Link href={"/login"}> 
                <button className="absolute top-30 left-5 text-grey-700 cursor-pointer hover:text-grey-900 flex items-center gap-1">
                    <ArrowLeft2/>
                    Back login
                </button>
                </Link>
                <ForgotPasswordForm />
                <div className="absolute bottom-0 left-0">
                    <Image
                        src="/auth/Apsara.svg"
                        className="object-cover w-[20rem] hidden md:block"
                        width={680}
                        height={680}
                        alt="Apsara"
                    />
                </div>
                <div className="absolute bottom-0 right-0 w-fit h-fit">
                    <Image
                        src="/auth/Angkor.svg"
                        className="object-cover ml-auto w-4/5 h-auto"
                        width={813}
                        height={462}
                        alt="Angkor"
                    />
                </div>

                <div className="absolute top-1/7 right-10 lg:right-10 w-fit h-fit">
                    <Image
                        src="/auth/romdol.svg"
                        className="object-cover rotate-10"
                        width={140}
                        height={140}
                        alt="Romdom"
                    />
                </div>
                <div className="absolute top-4/7 right-1/7 w-fit h-fit hidden lg:block">
                    <Image
                        src="/auth/romdol.svg"
                        className="object-cover rotate-10"
                        width={140}
                        height={140}
                        alt="Romdom"
                    />
                </div>
            </div>
        </>
    );

}