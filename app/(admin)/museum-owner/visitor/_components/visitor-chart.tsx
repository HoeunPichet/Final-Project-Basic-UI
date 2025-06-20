import React from "react";
import { apiRequest } from "@/utils/api";
import { ApiResponse, PageProps } from "@/types/response";
import { MonthlyVisitorStat, VisitorStatistic } from "./types";
import {VisitorStatisticTooltip} from "@/app/(admin)/museum-owner/visitor/_components/visitor-statistic";

export const VisitorChart = async ({ searchParams }: PageProps) => {
    const resolvedParams =  await searchParams;
    const yearFilter = resolvedParams?.year_filter || "THIS_YEAR";

    const responseVisitorsChart = await apiRequest<ApiResponse<MonthlyVisitorStat[]>>(
        `/chart/visitor/museum?yearFilter=${yearFilter}`
    );
    const visitorsChart = responseVisitorsChart.payload ?? [];

    const responseVisitorStatistic = await apiRequest<ApiResponse<VisitorStatistic>>(
        `/visitors/museum/statistic`
    );
    const visitorStatistic = responseVisitorStatistic.payload ?? null;

    return <VisitorStatisticTooltip visitorsChart={visitorsChart} visitorStatistic={visitorStatistic} />;
};
