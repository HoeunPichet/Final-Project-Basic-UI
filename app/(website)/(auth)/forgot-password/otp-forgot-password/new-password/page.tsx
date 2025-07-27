
import Image from "next/image";
import { AuthHeader } from "@/components/layout/auth-header";
import { NewPasswordForm } from "../../../_components/new-password";

interface NewPasswordPageProps {
    searchParams: Promise<{
        token?: string;
    }>;
}

export default async function NewPassword({ searchParams }: NewPasswordPageProps) {
    const resolvedSearchParams = await searchParams;
    const token = resolvedSearchParams?.token || "";
    return (
        <>
            <AuthHeader />
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen overflow-hidden">
                {/* Form Section - Full width on mobile, 7/12 on desktop */}
                <div className="col-span-1 lg:col-span-7 relative flex items-center justify-center px-4 sm:px-6 lg:px-12 xl:px-16">
                    <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl">
                        <NewPasswordForm token={token} />
                    </div>
                    
                    {/* Angkor image - hidden on mobile, visible on desktop */}
                    <div className="absolute bottom-0 left-0 hidden lg:block">
                        <Image
                            src="/auth/angkor.svg"
                            className="object-cover w-4/6 h-auto"
                            width={840}
                            height={462}
                            alt="angkor"
                        />
                    </div>
                </div>
                
                {/* Decorative Section - Hidden on mobile, visible on desktop */}
                <div className="hidden lg:block col-span-5 bg-primary-700 relative min-h-screen z-1000">
                    {/* Romdom white image - top right */}
                    <div className="absolute top-8 right-[80%] w-fit h-fit">
                        <Image
                            src="/auth/romdolwhite.png"
                            className="object-cover"
                            width={110}
                            height={110}
                            alt="Romdom"
                        />
                    </div>
                    
                    {/* Apsara image - bottom right */}
                    <div className="absolute ml-auto w-4/5 bottom-0 right-0">
                        <Image
                            src="/auth/apsara1.png"
                            className="object-cover w-[20rem]"
                            width={680}
                            height={680}
                            alt="apsara"
                        />
                    </div>
                    
                    {/* Romdom white image - bottom */}
                    <div className="absolute bottom-0 right-[80%] w-fit h-[70px] overflow-hidden">
                        <Image
                            src="/auth/romdolwhite.png"
                            className="object-cover"
                            width={110}
                            height={110}
                            alt="romdom"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}