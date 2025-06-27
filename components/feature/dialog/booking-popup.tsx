// BookingPopupClient.tsx (Client Component)
"use client"
import { authWebillAction } from "@/action/webill/auth-webill-action";
import { webillAction } from "@/action/webill/booking-payment-action";
import BookingTicket from "@/app/(website)/(content)/booking/_components/booking-ticket";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { FC, ReactNode, useState } from "react";
import { toast } from "sonner";

type BookingPopupClientProps = {
    triggerButton: ReactNode;
    dialogHeader: ReactNode;
    museumId: string | number;
    Local: string ; 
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
    console.log("museumId" ,museumId)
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
          
            const accessToken = tokenWebill?.data?.access_token;
            console.log("accessToken" , accessToken)
            if (accessToken) {
                setToken(accessToken);
            } else {
                toast.warning("No booking yet?");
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
                    <div className="flex justify-center items-center p-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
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
                        <p>No booking yet?</p>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};