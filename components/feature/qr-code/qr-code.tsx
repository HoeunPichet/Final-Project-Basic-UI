import Image from "next/image"
import bank from "../../../public/qr/kbprasacbank-logo.png"
import webill from "../../../public/banner/webill365_logo.svg";
import { QRCodeCanvas } from "../qr/qr-code-canvas";

type QrCodeProps = {
    khqrData: string;
    billNo: string
    dollar: number
    isCheckingPayment?: boolean;
}

export default function QrCode({ khqrData, billNo, dollar }: QrCodeProps) {
    return (
        <>
            <div className="p-2 flex flex-col lg:flex-row gap-8">
                <div className="flex-1 items-end md:space-y-6 space-y">
                    <div>
                        <h3 className="text-h4 font-semibold text-grey-00 mb-4">Payment Method</h3>
                        <p className="text-grey-700">Scan to pay with KHQR or transfer to Virtual Account</p>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-primary-700 p-4 rounded-sm w-fit">
                            <Image src={bank} alt="ppcbank" className="object-cover" width={200} height={200} />
                        </div>

                        <div className="space-y-3">
                            <div>
                                <h4 className="text-gray-500 font-medium">Bill account no.</h4>
                                <p className="text-gray-800 font-medium">{billNo}</p>
                            </div>
                        </div>
                    </div>
                    <div className="md:pt-8 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">Powered by :</span>
                            <Image src={webill} alt="qr" width={100} height={100} className="object-cover p-3" />
                        </div>
                    </div>
                </div>
                <div className="sm:min-w-[50px] md:min-w-[100px] lg:min-w-[200px]">
                    <div className="shadow rounded-lg space-y-2 text-center relative bg-white overflow-hidden">
                        <div className="bg-primary-700 border border-primary-700 relative">
                            <div className="absolute -bottom-2 right-0 rotate-35 translate-x-1/2 w-full h-full bg-primary-700"></div>
                            <h2 className="text-lg font-bold text-white py-2">KHQR</h2>
                        </div>
                        <div className="p-4 space-y-2">
                            <p className="text-sm font-medium text-gray-700">DOEUN KONGDEN</p>
                            <p className="text-xl font-bold text-black">${dollar}</p>
                            <div className="flex justify-center shrink-0">
                                <QRCodeCanvas text={khqrData} showDollarLogo canvasSize={200}
                                    logoSize={40}
                                    backgroundColor="#ffffff"
                                    margin={2} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
