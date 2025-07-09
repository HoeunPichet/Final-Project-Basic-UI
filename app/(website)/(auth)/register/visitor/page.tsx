import { JSX } from "react";
import { RegisterForm } from "../../_components/register";
import Image from "next/image";
import { AuthHeader } from "@/components/layout/auth-header";
export default function RegisterVisitorPage(): JSX.Element {
    return (
        <>
            <AuthHeader />
            <RegisterForm />
            <div className="absolute bottom-0 right-0 z-10">
                <Image
                    src="/auth/apsora-right.svg"
                    className="object-cover w-[20rem] hidden md:block"
                    width={680}
                    height={680}
                    alt="Apsara"
                />
            </div>
            <div className="absolute bottom-0 left-0 w-fit h-fit hidden sm:hidden md:block">
                <Image
                    src="/auth/angkor.svg"
                    className="object-cover  w-4/5 h-auto"
                    width={813}
                    height={462}
                    alt="Angkor"
                />
            </div>
        </>
    );

}