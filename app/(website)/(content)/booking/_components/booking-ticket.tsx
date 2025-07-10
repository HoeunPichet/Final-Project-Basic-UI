/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useState, ChangeEvent, useTransition, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Add, Minus, TickCircle } from 'iconsax-reactjs';
import Image from 'next/image';
import { DatePicker } from '@/components/ui/date-picker';
import { toast } from 'sonner';
import { createQuickBillAction } from '@/action/webill/quick-bills-action';
import getCurrentDateTime from '@/action/webill/get-date';
import { statusWebillAction } from '@/action/webill/status -payment-action';
import { bookingIndividualTicketAction as validateBookingIndividualTicket } from '@/action/booking/booking-individual-validation-action';
import { bookingIndividualTicketAction as createBookingIndividualTicket } from '@/action/booking/booking-individual-action';
import { bookingTourTicketAction } from '@/action/booking/booking-tour-action';
import { MdodelQr } from '@/components/feature/qr-code/model-qr';

// Type definitions
type TicketType = 'Local' | 'Foreigner';
type TabType = 'Individual' | 'Tour';
type QuantityAction = 'increment' | 'decrement';

interface BookingState {
    ticketType: TicketType;
    quantity: number;
    activeTab: TabType;
    museumId?: string | number;
    token?: string;
}

type BookingTicketProps = {
    museumId: string | number;
    Local: string;
    Foreigner: string;
    onClose?: () => void;
    token?: string;
    
};

const BookingTicket: React.FC<BookingTicketProps> = ({ museumId, Local, Foreigner, onClose, token }) => {
    // Basic state
    const [ticketType, setTicketType] = useState<TicketType>('Local');
    const [quantity, setQuantity] = useState<number>(1);
    const [activeTab, setActiveTab] = useState<TabType>('Individual');

    // Date state - simple string for DatePicker
    const [bookingDate, setBookingDate] = useState<string>('');

    // Loading state for server action
    const [isPending, startTransition] = useTransition();

    function toISOStringFromReadable(dateString: string): string {
        const date = new Date(dateString); 
        return date.toISOString();     
    }

    // QR Code state
    const [khqrData, setKhqrData] = useState<string>('');
    const [billNo, setBillNo] = useState<string>('');
    const [showQrModal, setShowQrModal] = useState<boolean>(false);

    // Create ticket prices from props
    const ticketPrices = {
        Local: parseFloat(Local) || 0,
        Foreigner: parseFloat(Foreigner) || 0
    };

    // Calculate prices
    const totalPriceInUSD = ticketPrices[ticketType] * quantity;
    const totalPriceInRiels = totalPriceInUSD * 4000;
    const [totalPriceInUSDs, setTotalPriceInUSD] = useState<number>(totalPriceInUSD);

    // Handle quantity changes
    const handleQuantityChange = (action: QuantityAction): void => {
        if (action === 'increment') {
            setQuantity(prev => prev + 1);
        } else if (action === 'decrement' && quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    // Handle quantity input change
    const handleQuantityInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const value = parseInt(e.target.value) || 1;
        setQuantity(Math.max(1, value));
    };

    // Handle date change from DatePicker
    const handleDateChange = (e: ChangeEvent<HTMLInputElement>): void => {
        setBookingDate(e.target.value);
    };

    // Check if form is valid
    const isFormValid = (): boolean => {
        if (!token) return false;
        if (!bookingDate.trim()) return false;
        if (quantity < 1) return false;
        return true;
    };

    // Function to create individual booking after payment is confirmed
    const createIndividualBookingAfterPayment = async () => {
        try {
            const bookingParams = {
                ticketPrice: ticketPrices[ticketType].toString(),
                slotAmount: quantity,
                typeBooking: activeTab.toLowerCase(), // 'individual' or 'tour'
                bookingDate: toISOStringFromReadable(bookingDate),
                museumId: museumId.toString(),
                typeTicket: ticketType.toUpperCase() // Convert to uppercase: 'LOCAL' or 'FOREIGNER'
            };


            const bookingResponse = await createBookingIndividualTicket(bookingParams);

            if (bookingResponse?.status === "OK") {
                toast.success("Booking created successfully!");
                // Close modal and parent dialog
                setShowQrModal(false);
                if (onClose) {
                    onClose();
                }
            } else {
                toast.error("Museum is closed on FRIDAY");
            }
        } catch (error) {
            toast.error("Error creating booking");
        }
    };

    // Function to create tour booking directly (no payment)
    const createTourBooking = async () => {
        try {
            const tourBookingParams = {
                slotAmount: quantity,
                bookingDate: toISOStringFromReadable(bookingDate),
                museumId: museumId.toString()
            };


            const bookingResponse = await bookingTourTicketAction(tourBookingParams);

            if (bookingResponse?.success === true) {
                toast.success("Tour request submitted successfully! You will receive a confirmation email once approved.");
                
                // Close the dialog
                if (onClose) {
                    onClose();
                }
            } else {
                if (bookingResponse?.errors) {
                        const errors = bookingResponse.errors;
                        if (errors.message) toast.error(errors.message);
                        if (errors.slotAmount) toast.error(errors.slotAmount);
                        if (errors.bookingDate) toast.error(errors.bookingDate);
                    } else if (bookingResponse?.message) {
                        toast.error(bookingResponse.message);
                    } else {
                        toast.error("Booking validation failed");
                    }
                    return;
            }
        } catch (error) {
            toast.error("Error submitting tour request");
        }
    };

    const billNos = [billNo];
    useEffect(() => {
        // Only start checking status if we have a bill number and it's Individual booking
        if (!billNo || activeTab !== 'Individual') return;

        const interval = setInterval(() => {
            startTransition(async () => {
                try {
                    const result = await statusWebillAction({ bill_no: billNos, token });
                    const data = result?.data || [];

                    if (data.length > 0) {
                        if (data[0].status_name === "Paid") {
                            // Payment is confirmed, create the individual booking
                            clearInterval(interval);

                            // Create individual booking after payment confirmation
                            const bookingResponse = await createBookingIndividualTicket({
                                ticketPrice: ticketPrices[ticketType].toString(),
                                slotAmount: quantity,
                                typeBooking: activeTab.toLowerCase(),
                                bookingDate: toISOStringFromReadable(bookingDate),
                                museumId: museumId.toString(),
                                typeTicket: ticketType.toUpperCase()
                            });

                            console.log("Booking response after payment:", bookingResponse);

                            // Handle booking creation result
                            console.log("Checking booking response success:", bookingResponse?.success);
                            console.log("Full booking response:", bookingResponse);
                            
                            // Check multiple possible success indicators
                            const isSuccess = bookingResponse?.success === true || 
                                            bookingResponse?.status === "OK" || 
                                            bookingResponse?.status === 200 ||
                                            (bookingResponse?.payload && !bookingResponse?.error);
                            
                            if (isSuccess) {
                                toast.success("Payment confirmed! Booking created successfully!");
                                // Close QR modal and parent dialog
                                setShowQrModal(false);
                                setKhqrData('');
                                setBillNo('');
                                if (onClose) {
                                    onClose();
                                }
                            } else {
                                console.error("Booking creation failed:", bookingResponse);
                                toast.error("Payment confirmed but booking creation failed. Please contact support.");
                            }
                        }
                    }
                } catch (error) {
                }
            });
        }, 2000);

        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [billNo, token, totalPriceInUSD, quantity, activeTab, bookingDate, museumId, ticketType]);

    // Handle booking submission
    const handleBookNow = (): void => {
        if (!isFormValid()) {
            if (!token) {
                toast.error("Authentication token is required");
                return;
            }
            if (!bookingDate.trim()) {
                toast.error("Please select a booking date");
                return;
            }
            return;
        }

        // Handle Tour booking directly without payment
        if (activeTab === 'Tour') {
            startTransition(async () => {
                await createTourBooking();
            });
            return;
        }

        // Handle Individual booking with validation before payment
        startTransition(async () => {
            try {
                // 1. Validate booking with server (validation only, not booking)
                console.log("ticketPrices", ticketPrices[ticketType]);
                const validationResponse = await validateBookingIndividualTicket({
                    ticketPrice: ticketPrices[ticketType].toString(),
                    slotAmount: quantity,
                    typeBooking: activeTab.toLowerCase(),
                    bookingDate: toISOStringFromReadable(bookingDate),
                    museumId: museumId.toString(),
                    typeTicket: ticketType.toUpperCase()
                });
                 console.log("validationResponse" , validationResponse )
                // If validation fails, show errors and do not proceed
                if (!validationResponse?.success) {
                    if (validationResponse?.errors) {
                        const errors = validationResponse.errors;
                        if (errors.message) toast.error(errors.message);
                        if (errors.slotAmount) toast.error(errors.slotAmount);
                        if (errors.bookingDate) toast.error(errors.bookingDate);
                    } else if (validationResponse?.message) {
                        toast.error(validationResponse.message);
                    } else {
                        toast.error("Booking validation failed");
                    }
                    return;
                }

                // 2. Proceed to payment/QR generation as before (do NOT create booking yet)
                const quickBillParams = {
                    account_name: "DOEUN KONGDEN",
                    payment_type: "1",
                    currency_code: "USD",
                    issue_datetime: getCurrentDateTime(),
                    payment_term: "1",
                    parent_account_no: "1120001415416",
                    amount: totalPriceInUSD,
                    remark: `Museum Ticket - ${activeTab} | ${ticketType} | Qty: ${quantity} | Museum ID: ${museumId} | Date: ${bookingDate}`
                };

                const response = await createQuickBillAction(quickBillParams, token);
                const isSuccess = response.status?.code === '200' ||
                    response.status?.code === 'SUCCESS' ||
                    response.data;

                if (isSuccess && response.data) {
                    const khqrDataFromResponse = response.data?.khqr_data;
                    const billNoResponse = response.data?.bill_no;
                    if (khqrDataFromResponse) {
                        setKhqrData(khqrDataFromResponse);
                        setBillNo(billNoResponse || "");
                        setTotalPriceInUSD(totalPriceInUSD);
                        setShowQrModal(true);
                    } else {
                        toast.error("QR code data not received");
                    }
                } else {
                    const errorMessage = response.status?.message || "Failed to create booking";
                    toast.error(errorMessage);
                }
            } catch (error) {
                toast.error(error instanceof Error ? error.message : "Booking failed");
            }
        });
    };

    return (
        <div className="w-full">
            <div className="flex flex-col gap-5">
                {/* Tab Navigation */}
                <div className="flex" role="tablist">
                    {(['Individual', 'Tour'] as TabType[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            role="tab"
                            aria-selected={activeTab === tab}
                            className={`flex-1 py-2 px-4 text-s2 border-b-2 transition-colors ${activeTab === tab
                                ? 'text-primary-700 border-primary-700'
                                : 'text-grey-900 border-transparent hover:text-grey-800'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Individual Tab Content */}
                {activeTab === 'Individual' && (
                    <>
                        {/* Ticket Options */}
                        <div className="space-y-3 mb-6">
                            {(Object.keys(ticketPrices) as TicketType[]).map((type) => (
                                <div
                                    key={type}
                                    className={`p-4 rounded-lg border-l-4 cursor-pointer transition-colors ${ticketType === type
                                        ? 'bg-grey-50 border-primary-700'
                                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                                        }`}
                                    onClick={() => setTicketType(type)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            setTicketType(type);
                                        }
                                    }}
                                >
                                    <div className="text-h6 text-grey-900">{type}</div>
                                    <div className="text-p1 text-grey-900">
                                        ${ticketPrices[type].toLocaleString()} / {(ticketPrices[type] * 4000).toLocaleString()} riels
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Ticket Type Buttons */}
                        <div className="flex items-center justify-between">
                            <label className="text-p2 text-grey-900">Ticket type</label>
                            <div className="flex gap-2">
                                {(Object.keys(ticketPrices) as TicketType[]).map((type) => (
                                    <Button
                                        key={type}
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setTicketType(type)}
                                        className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${ticketType === type
                                            ? 'bg-primary-700 text-white'
                                            : 'text-primary-700 hover:bg-primary-800'
                                            }`}
                                    >
                                        <TickCircle
                                            variant="Outline"
                                            size={20}
                                            className={ticketType === type ? 'block' : 'hidden'}
                                        />
                                        {type}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center justify-between">
                            <label className="text-p2 text-grey-900">Quantity</label>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleQuantityChange('decrement')}
                                    disabled={quantity <= 1 || isPending}
                                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Decrease quantity"
                                >
                                    <Minus className="w-4 h-4 text-gray-600" />
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={handleQuantityInputChange}
                                    min="1"
                                    disabled={isPending}
                                    className="w-32 h-10 px-3 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:opacity-50"
                                    aria-label="Quantity"
                                />
                                <button
                                    onClick={() => handleQuantityChange('increment')}
                                    disabled={isPending}
                                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Increase quantity"
                                >
                                    <Add className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                        </div>
                         
                        {/* Booking Date */}
                        <div className="flex items-center justify-between">
                            <label className="text-p2 text-grey-900">Booking Date</label>
                            <div className="w-64">
                                <DatePicker
                                    name="booking-date"
                                    value={bookingDate}
                                    onChange={handleDateChange}
                                    disabled={isPending}
                                    placeholder="Select booking date"
                                />
                            </div>
                        </div>

                        {/* Payment Support */}
                        <div className="flex items-center justify-between">
                            <label className="text-p2 text-grey-900">Payment support</label>
                            <Image src="/banner/webill365_logo.svg" width={20} height={40} alt="webill" className="w-28" />
                        </div>

                        {/* Total Price */}
                        <div className="flex justify-between items-center py-2 border-t border-t-primary-700">
                            <span className="text-p2 text-grey-900">Total Price:</span>
                            <span className="text-lg font-semibold text-gray-900">
                                ${totalPriceInUSD} / {totalPriceInRiels.toLocaleString()} riels
                            </span>
                        </div>

                        {/* Book Now Button */}
                        <Button
                            onClick={handleBookNow}
                            disabled={isPending || !isFormValid()}
                            className="w-full bg-primary-700 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isPending ? 'Processing...' : 'Book now'}
                        </Button>
                    </>
                )}

                {/* Tour Tab Content */}
                {activeTab === 'Tour' && (
                    <>
                        {/* Quantity */}
                        <div className="flex flex-col gap-4">
                            <label className="text-p2 text-grey-900">Quantity</label>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleQuantityChange('decrement')}
                                    disabled={quantity <= 1 || isPending}
                                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Decrease quantity"
                                >
                                    <Minus className="w-4 h-4 text-gray-600" />
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={handleQuantityInputChange}
                                    min="1"
                                    disabled={isPending}
                                    className="flex-1 h-10 px-3 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:opacity-50"
                                    aria-label="Quantity"
                                />
                                <button
                                    onClick={() => handleQuantityChange('increment')}
                                    disabled={isPending}
                                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Increase quantity"
                                >
                                    <Add className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                        </div>

                        {/* Booking Date */}
                        <div className="flex flex-col gap-4">
                            <label className="text-p2 text-grey-900">Booking Date</label>
                            <div className="w-full">
                                <DatePicker
                                    name="tour-booking-date"
                                    value={bookingDate}
                                    onChange={handleDateChange}
                                    disabled={isPending}
                                    placeholder="Select booking date"
                                />
                            </div>
                        </div>

                        {/* Request Now Button */}
                        <Button
                            onClick={handleBookNow}
                            disabled={isPending || !isFormValid()}
                            className="w-full bg-primary-700 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isPending ? 'Booking...' : 'Request Now'}
                        </Button>

                        {/* Information Message */}
                        <div className="p-4 bg-gray-50 border-l-4 border-primary-700 rounded-r-lg">
                            <p className="text-sm text-grey-900 leading-relaxed">
                                Request your museum tour reservation today. After submission, your tour request will be
                                reviewed by our museum staff. Once approved, a confirmation with your unique QR code
                                ticket will be sent to your email. Please ensure your contact information is accurate to
                                receive your digital ticket.
                            </p>
                        </div>
                    </>
                )}
            </div>

            {/* QR Code Modal - Only show for Individual bookings */}
            {showQrModal && khqrData && activeTab === 'Individual' && (
                <MdodelQr
                    khqrData={khqrData}
                    billNo={billNo}
                    dollar={totalPriceInUSDs}
                    isOpen={showQrModal}
                    onClose={() => {
                        setShowQrModal(false);
                        setKhqrData('');
                        // Close parent dialog after QR modal closes
                        if (onClose) {
                            onClose();
                        }
                    }}
                />
            )}
        </div>
    );
};

export default BookingTicket;