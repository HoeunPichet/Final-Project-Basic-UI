"use client";

import Innercard from "@/components/feature/card/inner-card";
import {ChartArea} from "lucide-react";
import {SelectYear} from "@/app/(admin)/museum-owner/visitor/_components/select-year";
import {Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import TrendCard from "@/components/feature/card/trend-card";
import {MoneyRecive, Ticket} from "iconsax-reactjs";
import React, { FC } from "react";
import {
    TicketSalesStatistic,
    MonthlyTicketTypeStat
} from "@/app/(admin)/museum-owner/ticket/_components/types";

interface BookingStatisticProps {
    monthlyTicketData: MonthlyTicketTypeStat[];
    overallTicketData: TicketSalesStatistic;
}

export const BookingStatistic: FC<BookingStatisticProps> = ({ monthlyTicketData, overallTicketData }) => {
    return (
        <div className="grid grid-cols-3 gap-7">
            {/* Bar Chart */}
            <Innercard className="col-span-2">
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex gap-2">
                        <ChartArea size={20} className="stroke-grey-200 stroke-2" />
                        <h6 className="text-s2 text-grey-900">Booking Analytics</h6>
                    </div>
                    <div className="">
                        <SelectYear name={"booking"} />
                    </div>
                </div>

                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={monthlyTicketData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid vertical={false} stroke='#dadada' />
                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                dx={-15}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                        const total = payload
                                            .filter(entry => entry.value !== undefined)
                                            .reduce((sum, entry) => sum + parseFloat(entry.value as string), 0);
                                        return (
                                            <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                                                <p className="font-semibold text-gray-800 mb-2">{label}</p>
                                                {payload.map((entry, index) => (
                                                    <div key={index} className="flex items-center gap-2 mb-1">
                                                        <div
                                                            className="w-3 h-3 rounded-sm"
                                                            style={{ backgroundColor: entry.color }}
                                                        />
                                                        <span className="text-sm text-gray-600">
                                                            {entry.dataKey === 'tours' ? 'tours' : 'individuals'}:
                                                            <span className="font-medium ml-1">{(entry.value || 0).toLocaleString()}</span>
                                                        </span>
                                                    </div>
                                                ))}
                                                <div className="border-t pt-2 mt-2">
                                                    <span className="text-sm font-semibold text-gray-800">
                                                        Total: {total.toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar
                                dataKey="tours"
                                stackId="a"
                                fill="#B50000"
                            />
                            <Bar
                                dataKey="individuals"
                                stackId="a"
                                fill="#FFE6E6"
                            />
                        </BarChart>
                    </ResponsiveContainer >
                </div >
            </Innercard >

            <div className="w-full grid gap-7">
                <TrendCard title="Total Sales" amount={ overallTicketData?.totalSales?.value ?? 0 } icon={<MoneyRecive />} percent={ overallTicketData?.totalSales?.percentageChange ?? 0 } />
                <TrendCard title="Tickets Sold" amount={ overallTicketData?.totalTicket?.value ?? 0 } icon={<Ticket />} percent={ overallTicketData?.totalTicket?.percentageChange ?? 0 } />
            </div>
        </div>
    );
}
