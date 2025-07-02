// BookingPopupClient.tsx (Client Component)
"use client"
import { authWebillAction } from "@/action/webill/auth-webill-action";
import { webillAction } from "@/action/webill/booking-payment-action";
import BookingTicket from "@/app/(website)/(content)/booking/_components/booking-ticket";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { AlertCircle } from "lucide-react";
import { FC, ReactNode, useState } from "react";
import { toast } from "sonner";

type BookingPopupClientProps = {
    triggerButton: ReactNode;
    dialogHeader: ReactNode;
    museumId: string | number;
    Local: string;
    Foreigner: string;
};

export const BookingPopupClient: FC<BookingPopupClientProps> = ({
    triggerButton,
    dialogHeader,
    museumId,
    Local,
    Foreigner,

}) => {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [token, setToken] = useState<string | null>(null);

    const handleCloseDialog = () => {
        setOpen(false);
        // Reset token when dialog closes
        setToken(null);
    };

    // Function to call the server action
    const handleWebillPayment = async () => {
        try {
            setIsLoading(true);
            const result = await webillAction({
                museumId: museumId.toString()
            });


            const tokenWebill = await authWebillAction({
                client_id: result?.payload?.clientId,
                client_secret: result?.payload?.clientSecret
            });
        
            const accessToken = tokenWebill?.data?.access_token || "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJidW5hdGhwaGVuZzRAZ21haWwuY29tIiwidXNlcklkIjoiZWZjNTYyYzQtOWVkYi00NmI3LWJmMmYtZDgxYjQ5NGYxNzIzIiwicm9sZXMiOlsiUk9MRV9WSVNJVE9SIl0sImlhdCI6MTc1MTQyMDIxMiwiZXhwIjoxNzUxNTA2NjEyfQ.Ij2Aith6BrakRnaLc-WyTvfVrb6TKF2F5bAD1QWMsP0";
            if (accessToken) {
                setToken(accessToken);
            } else {
                return;
            }

        } catch (error) {
            toast.error("Payment failed. Please try again.");
            console.error("Payment error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild onClick={handleWebillPayment}>
                {triggerButton}
            </DialogTrigger>
            <DialogContent
                className="max-w-[800px] sm:max-h-[100vh] overflow-auto hidden-scroll bg-white"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-h5 flex items-center gap-2">
                        {dialogHeader}
                    </DialogTitle>
                </DialogHeader>
                {isLoading ? (
                    <div className="flex flex-col justify-center items-center p-20 gap-3">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-grey-800"></div>
                        <p className="text-grey-800">Checking...</p>
                    </div>
                ) : token ? (
                    <BookingTicket
                        onClose={handleCloseDialog}
                        museumId={museumId}
                        Foreigner={Foreigner}
                        Local={Local}
                        token={token}
                    />
                ) : (
                    <div className="flex justify-center items-center p-8">
                        {/* Modal Content */}
                        <div className="text-center space-y-4">
                            <div className="flex justify-center mb-4">
                                <AlertCircle size={64} className="text-yellow" />
                            </div>

                            <h2 className="text-2xl font-bold text-grey-900">
                                Booking Unavailable
                            </h2>

                            <p className="text-grey-600">
                                We apologize, but ticket booking is not currently available.
                                Please check back later or contact the museum directly for more information.
                            </p>

                            <div className="flex justify-center space-x-4 pt-4">
                                <Button size={"md"} onClick={() => setOpen(false)}>Understood</Button>
                            </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};
