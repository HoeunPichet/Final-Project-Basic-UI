export type MonthlyVisitorStat = {
    month: string;
    visitors: number;
    fullMonth: string;
};

export type VisitorStatistic = {
    totalVisitors: {
        value: number | 0;
        percentageChange: number | 0.0;
    };
    newVisitors: {
        value: number;
        percentageChange: number;
    };
};
