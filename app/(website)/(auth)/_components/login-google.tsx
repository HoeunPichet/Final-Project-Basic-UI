import { Button } from "@/components/ui/button";
import Image from "next/image";
import { FC, useState } from "react";
import loadingImageGrey from "../../../../public/loading/loading-grey.svg"
import { signIn } from "next-auth/react";
import { toast } from "sonner";

interface LoginGoogleProps {
    handleGoogleLogin?: () => void;
    isLoading?: boolean;
}

const LoginGoogle: FC<LoginGoogleProps> = ({
    isLoading = false
}) => {
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    // Handle Google login
    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);
        try {
            const result = await signIn("google", {
                redirect: true,
                callbackUrl: "/",
            }
            );
            console.log("google-man", result)
            
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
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
                    <Image
                        src={loadingImageGrey}
                        className="w-7 h-7 object-cover"
                        width={28}
                        height={28}
                        alt="loading"
                    />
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

export default LoginGoogle;