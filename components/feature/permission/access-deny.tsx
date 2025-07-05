import { Button } from "@/components/ui/button";
import { ArrowRight } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

export const AccessDeny: FC = () => {
    return (
        <>
            <div className="w-full h-screen flex flex-col gap-3 items-center justify-center">
                <h5 className="text-h5 text-primary-700">
                    Permission Denied
                </h5>
                <p className="text-grey-800">
                    You don&apos;t have permission to view this feature.
                </p>
                <Image
                    src={"/images/unauthorize.jpg"}
                    className="h-1/2 max-h-72 w-auto"
                    width={2000}
                    height={2000}
                    alt="Access Denied"
                    priority
                />
                <Link href={"/login"}>
                    <Button>
                        Go to login
                        <ArrowRight />
                    </Button>
                </Link>
            </div>
        </>
    );
}
