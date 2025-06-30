import { authWebillAction } from "@/action/webill/auth-webill-action";
import getCurrentDateTime from "@/action/webill/get-date";
import { QRCodeCanvas } from "@/components/feature/qr/qr-code-canvas";
import { QuickBillWebill } from "@/types/quick-bill";
import { ApiResponse, ApiResponseWebill } from "@/types/response";
import { TourProps } from "@/types/tour";
import { apiRequest } from "@/utils/api";
import { apiRequestWebill } from "@/utils/api-webill";
import { formatDate } from "@/utils/format";
import { PaymentStatusChecker } from "../../_components/payment-status-checker";

interface PageProps {
    params: { paymentQrId?: string };
    searchParams: { [key: string]: string | string[] | undefined };
}

export default async function PaymentQRPage({ params, searchParams }: PageProps) {
    const tourId = params?.paymentQrId;
    const amount = searchParams?.amount as string | undefined;
    const accountName = searchParams?.account_name as string | undefined;
    const accountNo = searchParams?.parent_account_no as string | undefined;
    const clientId = searchParams?.client_id as string | undefined;
    const clientSecret = searchParams?.client_secret as string | undefined;
    
    console.log("tourId", tourId)
    console.log("amount", amount)
    console.log("accountName", accountName)
    console.log("accountNo", accountNo)
    console.log("clientId", clientId)
    console.log("clientSecret", clientSecret)
    
    const tokenWebill = await authWebillAction({
        client_id: clientId,
        client_secret: clientSecret
    });
    const accessToken = tokenWebill?.data?.access_token;
    
    const response = await apiRequestWebill<ApiResponseWebill<QuickBillWebill>>(
        `/quick-bills`,
        {
            method: 'POST',
            body: {
                account_name: accountName,
                payment_type: 1,
                currency_code: "USD",
                issue_datetime: getCurrentDateTime(),
                amount: amount,
                payment_term: "7",
                parent_account_no: accountNo,
                remark: "Payment for booking tour with ID: " + tourId
            },
            headers: {
                "Authorization": `Bearer ${accessToken}`
            }
        }
    );

    const data = await apiRequest<ApiResponse<TourProps>>(
        `/tours/payment/${tourId}?khQrData=${response?.data?.khqr_data}`,
    );
    
    console.log("data", data)
    console.log("accessToken", accessToken)
    console.log("response", response)

    return (
       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-8">
            {/* Payment Status Checker - Client Component for polling */}
            <PaymentStatusChecker
                tourId={tourId || ""} 
                billNo={response?.data?.bill_no || "000062202506270000001401"} 
                token={accessToken || ""} 
            />
            
            <div className="w-full max-w-xl rounded-t-2xl bg-[#b71c1c] p-8 text-white text-center">
                <div className="text-2xl md:text-3xl font-bold flex items-center justify-center gap-2">
                    <span role="img" aria-label="ticket">🎫</span> Booking Tour Payment!
                </div>
                <div className="mt-2 text-lg">Please complete your payment to receive your ticket</div>
            </div>
            <div className="w-full max-w-xl border-x border-b rounded-b-2xl border-[#b71c1c] bg-white">
                <div className="bg-red-100 text-red-800 text-center px-4 py-3 border-b border-[#b71c1c]">
                    <span className="font-semibold">Action Required:</span> Scan the payment QR code below to complete your transaction. Your ticket will be emailed after payment verification.<br />
                    {/* Status message will be shown by PaymentStatusChecker component */}
                </div>
                <div className="flex flex-col items-center py-8">
                    <div className="border-2 border-dashed border-[#b71c1c] rounded-xl p-6 w-full max-w-md bg-gray-50">
                        <div className="flex flex-col items-center">
                            <div className="text-xl font-semibold text-blue-900 mb-2 flex items-center gap-2">
                                <span role="img" aria-label="qr">🧾</span> Payment QR Code
                            </div>
                            <div className="text-gray-600 text-sm mb-4 text-center">
                                Scan this QR code at the payment counter to complete your booking
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
                                <QRCodeCanvas showDollarLogo text={response?.data?.khqr_data || "00020101021229650014khqr_test@ppcb011397000000072110226Phnom Penh Commercial Bank520459995303840540115802KH5912THYDY DANETH6010PHNOM PENH622801240000622025061900000003019917001317502996158266304AB31"} />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 text-center">
                        <div className="text-pink-600 font-semibold text-lg mb-2">⬤ Total Amount</div>
                        <div className="border-2 border-dashed border-[#b71c1c] rounded-xl px-8 py-4 text-2xl font-bold bg-gray-50 inline-block">
                            ${data?.payload?.tourPrice || "0.00"}
                        </div>
                    </div>
                </div>
                {/* Booking Summary Section */}
                <div className="flex flex-col items-center justify-center w-full mt-8">
                  <div className="w-full max-w-2xl rounded-t-2xl bg-white p-8 shadow-lg">
                    <div className="text-2xl font-bold flex items-center gap-2 mb-6">
                      <span role="img" aria-label="summary">📄</span> Booking Summary
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <tbody>
                          <tr>
                            <td className="py-2 font-semibold w-1/3">Booking ID:</td>
                            <td className="py-2 text-red-600">{data?.payload?.bookingId || "-"}</td>
                          </tr>
                          <tr>
                            <td className="py-2 font-semibold">Museum:</td>
                            <td className="py-2">{data?.payload?.museumName || "-"}</td>
                          </tr>
                          <tr>
                            <td className="py-2 font-semibold">Visit Date & Time:</td>
                            <td className="py-2">{formatDate(data?.payload?.bookingDate || "")|| "-"}</td>
                          </tr>
                          <tr>
                            <td className="py-2 font-semibold">Booking Type:</td>
                            <td className="py-2">{data?.payload?.bookingType || "-"}</td>
                          </tr>
                          <tr>
                            <td className="py-2 font-semibold">Number of Tickets:</td>
                            <td className="py-2">{data?.payload?.slotAmount || "-"}</td>
                          </tr>
                         
                          <tr>
                            <td className="py-2 font-semibold">Status:</td>
                            <td className="py-2">
                              <span className={`inline-block px-4 py-1 rounded-full font-semibold ${
                                data?.payload?.status?.toLowerCase() === "paid" 
                                  ? "bg-green-500 text-white" 
                                  : "bg-yellow-500 text-white"
                              }`}>
                                {data?.payload?.status || "-"}
                                {data?.payload?.status?.toLowerCase() !== "paid" && (
                                  <span className="ml-2 animate-pulse">⏳</span>
                                )}
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2 font-semibold">Purchased Date:</td>
                            <td className="py-2">{formatDate(data?.payload?.createdAt || "")|| "-"}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <footer className="w-full max-w-2xl rounded-b-2xl bg-[#181c2a] text-white text-center p-6 mt-0">
                    <div className="text-sm mb-2">© 2025 <span className="font-bold">{"selamonty"}</span>. All rights reserved.</div>
                    <div className="text-xs mb-2">This is an automated email. Please do not reply to this message.</div>    
                    <div className="text-base font-semibold">Questions? We are here to help</div>
                    <div className="text-yellow-300 text-sm">{data?.payload?.museumEmail || "-"} | {data?.payload?.museumContactNumber || "-"}</div>
                  </footer>
                </div>
            </div>
        </div>
    );
}