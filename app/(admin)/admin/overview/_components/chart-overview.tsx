"use client"

import Innercard from '@/components/feature/card/inner-card';
import { ChartArea } from 'lucide-react';
import React from 'react';
import { XAxis, YAxis, ResponsiveContainer, Area, AreaChart, Tooltip } from 'recharts';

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

interface TooltipProps {
    active?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
        <Innercard>
            <div className="mb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <ChartArea size={24} className="stroke-grey-200 stroke-2" />
                        <h6 className="text-s2 text-grey-900">Followers Trend</h6>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">This Year</span>
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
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
                            domain={[0, 800]}
                            ticks={[0, 200, 400, 600, 800]}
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
    );
}
