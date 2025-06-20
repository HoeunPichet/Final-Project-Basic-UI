"use client";

import Innercard from "@/components/feature/card/inner-card";
import {ChartArea} from "lucide-react";
import {SelectYear} from "@/app/(admin)/museum-owner/visitor/_components/select-year";
import {Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import TrendCard from "@/components/feature/card/trend-card";
import {Profile2User} from "iconsax-reactjs";
import React, {FC} from "react";
import {MonthlyVisitorStat, VisitorStatistic} from "@/app/(admin)/museum-owner/visitor/_components/types";

interface VisitorStatisticTooltipProps {
    visitorsChart: MonthlyVisitorStat[];
    visitorStatistic: VisitorStatistic | null;
}

interface TooltipProps {
    active?: boolean;
    payload?: {
        name: string;
        value: number;
        payload: MonthlyVisitorStat;
    }[];
    label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md">
                <p className="text-sm font-medium text-gray-900">{`${label}`}</p>
                <p className="text-sm text-gray-600">
                    <span className="font-medium text-red-600">{`Visitors: ${payload[0].value.toLocaleString()}`}</span>
                </p>
            </div>
        );
    }
    return null;
};

export const VisitorStatisticTooltip: FC<VisitorStatisticTooltipProps> = ({ visitorsChart, visitorStatistic }) => {
    return (
        <div className="grid grid-cols-3 gap-7">
            {/* Area Chart */}
            <Innercard className="col-span-2">
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex gap-2">
                        <ChartArea
                            size={20}
                            className="stroke-grey-200 stroke-2"
                        />
                        <h6 className="text-s2 text-grey-900">Visitor Trend</h6>
                    </div>
                    <div className="">
                        <SelectYear name={"visitors"} />
                    </div>
                </div>

                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={visitorsChart || []}
                            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient
                                    id="followersGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#FFB0B0"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#FFB0B0"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} stroke="#dadada" />
                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: "#6b7280" }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: "#6b7280" }}
                                dx={-15}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="linear"
                                dataKey="visitors"
                                stroke="#B50000"
                                strokeWidth={2}
                                fill="url(#followersGradient)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </Innercard>

            {/* Donut Chart */}
            <div className="flex flex-col gap-y-7">
                <TrendCard
                    title="Total Visitors"
                    amount={visitorStatistic?.totalVisitors?.value ?? 0}
                    icon={<Profile2User />}
                    percent={visitorStatistic?.totalVisitors?.percentageChange ?? 0}
                />
                <TrendCard
                    title="New Visitors"
                    amount={visitorStatistic?.newVisitors?.value ?? 0}
                    icon={<Profile2User />}
                    percent={visitorStatistic?.newVisitors?.percentageChange ?? 0}
                />
            </div>
        </div>
    );
}
