import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import QrCode from "./qr-code"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

type MdodelQrProps = {
    khqrData: string;
    billNo:string;
    isOpen: boolean;
    dollar:number;
    onClose: () => void;
}

export function MdodelQr({ khqrData, billNo , isOpen, onClose , dollar }: MdodelQrProps) {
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
                className="sm:max-w-4xl bg-white"
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                onPointerDownOutside={(e) => {
                    // Allow closing by clicking outside
                    onClose();
                }}
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                onEscapeKeyDown={(e) => {
                    // Allow closing with escape key
                    onClose();
                }}
            >
                {/* Visually hidden DialogTitle to satisfy accessibility requirements */}
                <DialogTitle asChild>
                    <VisuallyHidden>QR Code Payment</VisuallyHidden>
                </DialogTitle>
                <QrCode khqrData={khqrData} billNo={billNo}  dollar={dollar}/>
            </DialogContent>
        </Dialog>
    )
}