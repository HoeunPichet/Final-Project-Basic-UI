/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import Innercard from '@/components/feature/card/inner-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartArea } from 'lucide-react';
import React from 'react';
import { XAxis, YAxis, ResponsiveContainer, Area, AreaChart, Tooltip, BarChart, CartesianGrid, Bar } from 'recharts';
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { CardContent } from '@/components/ui/card';

// Sample data that matches the trend pattern from your image
const followersData = [
    { month: "Jan", followers: 600 },
    { month: "Feb", followers: 720 },
    { month: "Mar", followers: 250 },
    { month: "Apr", followers: 620 },
    { month: "May", followers: 140 },
    { month: "Jun", followers: 180 },
    { month: "Jul", followers: 350 },
    { month: "Aug", followers: 420 },
    { month: "Sep", followers: 480 },
    { month: "Oct", followers: 520 },
    { month: "Nov", followers: 320 },
    { month: "Dec", followers: 150 }
];



const chartDataBar = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
  { month: "July", desktop: 320, mobile: 160 },
  { month: "August", desktop: 280, mobile: 180 },
  { month: "September", desktop: 350, mobile: 220 },
  { month: "October", desktop: 290, mobile: 150 },
  { month: "November", desktop: 240, mobile: 170 },
  { month: "December", desktop: 195, mobile: 90 },
]

const chartConfig = {
    value: {
        label: "Museums",
    },
    pending: {
        label: "Pending",
        color: "#b50000",
    },
    approved: {
        label: "Approved",
        color: "#ffe6e6",
    },
} satisfies ChartConfig;


interface TooltipProps {
    active?: boolean;
    payload?: any[];
    label?: string;
}

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md">
                <p className="text-sm font-medium text-gray-900">{`${label}`}</p>
                <p className="text-sm text-gray-600">
                    <span className="font-medium text-red-600">{`Followers: ${payload[0].value.toLocaleString()}`}</span>
                </p>
            </div>
        );
    }
    return null;
};

export const ChartOverview = () => {
    return (
        <div className="grid grid-cols-2 gap-7">
            {/* Area Chart */}
            <Innercard className="">
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex gap-2">
                        <ChartArea size={20} className="stroke-grey-200 stroke-2" />
                        <h6 className="text-s2 text-grey-900">Followers Trend</h6>
                    </div>
                    <div className="">
                        <Select name="follower">
                            <SelectTrigger className="w-full !h-10">
                                <SelectValue placeholder="This Year" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">This Year</SelectItem>
                                <SelectItem value="2">Last Year</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={followersData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="followersGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#FFB0B0" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#FFB0B0" stopOpacity={0} />
                                </linearGradient>
                            </defs>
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
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="followers"
                                stroke="#B50000"
                                strokeWidth={2}
                                fill="url(#followersGradient)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </Innercard>

            {/* Bar Chart */}
            <Innercard className="">
                <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                        <ChartArea size={20} className="stroke-grey-200 stroke-2" />
                        <h6 className="text-s2 text-grey-900">Museum Registration</h6>
                    </div>
                    <div className="">
                        <Select name="follower">
                            <SelectTrigger className="w-full !h-10">
                                <SelectValue placeholder="This Year" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">This Year</SelectItem>
                                <SelectItem value="2">Last Year</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="h-80 w-full">
                    
                    <CardContent>
                        <ChartContainer config={chartConfig}>
                            <BarChart accessibilityLayer data={chartDataBar}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                    tickFormatter={(value) => value.slice(0, 3)}
                                />
                                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                                <ChartLegend content={<ChartLegendContent />} />
                                <Bar
                                    dataKey="desktop"
                                    stackId="a"
                                    fill="#B50000"
                                    radius={[0, 0, 2, 2]}
                                />
                                <Bar
                                    dataKey="mobile"
                                    stackId="a"
                                    fill="#FFB0B0"
                                    radius={[2, 2, 0, 0]}
                                />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </div>
            </Innercard>
        </div>
    );
}
