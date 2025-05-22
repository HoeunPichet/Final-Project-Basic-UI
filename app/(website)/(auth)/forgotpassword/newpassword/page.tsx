import { JSX } from "react";
import { NewPasswordForm } from "../../_components/new-password";
import Image from "next/image";
import { ArrowLeft2 } from "iconsax-reactjs";
import { AuthHeader } from "@/components/layout/auth-header";

export default function NewPassword(): JSX.Element {
    return (
        <>
            <AuthHeader />
             <button className="absolute top-30 left-5 text-grey-700 cursor-pointer hover:text-grey-900 flex items-center gap-1">
                                <ArrowLeft2/>
                                Back login
                            </button>
            <div className="grid grid-cols-12 min-h-screen overflow-hidden">
                <div className="col-span-6 relative">
                    <NewPasswordForm />
                    <div className="absolute bottom-0 left-0">
                        <Image
                         src="/auth/Angkor.svg"
                            className="object-cover w-4/6 h-auto"
                            width={840}
                            height={462}
                            alt="Angkor"
                        />
                    </div>
                    <div className="absolute top-0 left-[80%] w-fit h-fit hidden lg:block">
                        <Image
                            src="/auth/romdol.svg"
                            className="object-cover"
                            width={140}
                            height={140}
                            alt="Romdom"
                        />
                    </div>
                </div>
                <div className="col-span-6 bg-primary-700 relative min-h-screen">
                    <div className="absolute top-0 right-[80%] w-fit h-fit hidden lg:block">
                        <Image
                            src="/auth/romdolwhite.png"
                            className="object-cover"
                            width={110}
                            height={110}
                            alt="Romdom"
                        />
                    </div>
                    <div className="absolute ml-auto w-4/6 bottom-0 right-0">
                        <Image
                            src="/auth/apsara1.png"
                            className="object-cover w-[20rem] hidden md:block"
                            width={680}
                            height={680}
                            alt="Apsara"
                        />
                    </div>
                    <div className="absolute bottom-0 right-[80%] w-fit h-[70px] overflow-hidden hidden lg:block">
                        <Image
                            src="/auth/romdolwhite.png"
                            className="object-cover"
                            width={110}
                            height={110}
                            alt="Romdom"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}