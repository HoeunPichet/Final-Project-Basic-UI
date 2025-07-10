import { AuthHeader } from "@/components/layout/auth-header";
import Image from "next/image";
import { RegisterMuseumOwnerForm } from "../../_components/register-museum";

interface RoleProps {
    searchParams: Promise<{
        role?: "visitor" | "museum-owner";
    }>;
}
export default async function MuseumOwnerRegisterPage({ searchParams }: RoleProps) {
    const resolvedSearchParams = await searchParams;
    const roles = resolvedSearchParams?.role || "";

    return (
        <>
            <AuthHeader isWhite={false} />
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen overflow-hidden">
                {/* Left side with images - hidden on mobile */}
                <div className="hidden lg:block lg:col-span-5 bg-primary-700 relative min-h-screen z-1000">
                    <div className="absolute bottom-0 right-[80%] w-fit h-[70px] overflow-hidden">
                        <Image
                            src="/auth/romdolwhite.png"
                            className="object-cover"
                            width={110}
                            height={110}
                            alt="romdom"
                        />
                    </div>
                    <div className="absolute top-0 left-[80%] w-fit h-fit">
                        <Image
                            src="/auth/romdolwhite.png"
                            className="object-cover"
                            width={110}
                            height={110}
                            alt="Romdom"
                        />
                    </div>
                    <div className="absolute ml-auto w-4/5 bottom-0 right-0">
                        <Image
                            src="/auth/museum-owner.png"
                            className="object-cover w-[30rem]"
                            width={900}
                            height={900}
                            alt="artifactsS"
                        />
                    </div>
                </div>
                
                {/* Right side with form - full width on mobile */}
                <div className="col-span-1 lg:col-span-7 my-auto relative px-4 sm:px-6 lg:px-8 ">
                    <RegisterMuseumOwnerForm role={roles} />
                </div>
                
                {/* Bottom image - hidden on mobile */}
                <div className="hidden lg:block absolute bottom-0 w-[25rem] right-0">
                    <Image
                        src="/auth/angkor.svg"
                        className="object-cover w-4/6 h-auto"
                        width={840}
                        height={462}
                        alt="angkor"
                    />
                </div>
            </div>
        </>
    );
}
