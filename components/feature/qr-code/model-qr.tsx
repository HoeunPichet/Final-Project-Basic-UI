import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import QrCode from "./qr-code"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

type MdodelQrProps = {
    khqrData: string;
    billNo: string;
    isOpen: boolean;
    dollar: number;
    onClose: () => void;
    isCheckingPayment?: boolean;
}

export function MdodelQr({ khqrData, billNo, isOpen, onClose, dollar, isCheckingPayment = false }: MdodelQrProps) {
    return (
        <Dialog 
            open={isOpen} 
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
        >
            <DialogContent  
                className="md:max-w-4xl lg:max-w-4xl max-w-md  max-h-[800px] sm:h-auto sm:max-h-[90vh] overflow-auto hidden-scroll bg-white mx-auto sm:my-8 p-4 sm:p-6"
                onPointerDownOutside={onClose}
                onEscapeKeyDown={onClose}
            >
                <DialogTitle asChild>
                    <VisuallyHidden>QR Code Payment</VisuallyHidden>
                </DialogTitle>
                <QrCode khqrData={khqrData} billNo={billNo} dollar={dollar} isCheckingPayment={isCheckingPayment}/>
            </DialogContent>
        </Dialog>
    )
}