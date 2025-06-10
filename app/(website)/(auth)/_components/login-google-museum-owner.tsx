/* eslint-disable @typescript-eslint/no-unused-vars */
// Updated LoginGoogleMuseumOwner component
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { FC, useState } from "react";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import LoadingForm from "@/components/feature/loading/loading-form";
import loadingImageGrey from "../../../../public/loading/loading-grey.svg"

interface LoginGoogleProps {
    handleGoogleLogin?: () => void;
    isLoading?: boolean;
}

interface RoleProps {
    role: string;
}
  
interface LoginGoogleMuseumOwnerProps extends LoginGoogleProps, RoleProps {}

const LoginGoogleMuseumOwner: FC<LoginGoogleMuseumOwnerProps> = ({
    isLoading = false,
    role
}) => {
    console.log("role:" , role)
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    // Handle Google login with museum owner role
    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);
        try {
            // Pass role as URL parameter for Google auth
            const callbackUrl = `/register/museum-owner-google?role=${encodeURIComponent(role)}`;
            
            await signIn("google", {
                redirect: true,
                callbackUrl: callbackUrl,
            });

        } catch (error) {
            console.error("Google login error:", error);
            toast.error("An error occurred during Google login");
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <>
            <Button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading || isGoogleLoading}
                className="flex items-center justify-center cursor-pointer gap-2 bg-white rounded-md border border-grey-400 px-4 py-2.5 hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isGoogleLoading ? (
                    <LoadingForm title="Signing in..." imageSrc={loadingImageGrey} titleColor="text-grey-200"/>

                ) : (
                    <>
                        <Image
                            src="/auth/google.png"
                            width={24}
                            height={24}
                            alt="Google"
                        />
                        <span className="text-s1 text-grey-700">
                            Sign in with Google
                        </span>
                    </>
                )}
            </Button>
        </>
    );
};

export default LoginGoogleMuseumOwner;