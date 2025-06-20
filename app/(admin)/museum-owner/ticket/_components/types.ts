export type MonthlyVisitorStat = {
    month: string;
    tours: number;
    individuals: number;
    fullMonth: string;
};

export type BookingStatistic = {
    totalSales: {
        value: number | 0;
        percentageChange: number | 0.0;
    };
    totalTickets: {
        value: number;
        percentageChange: number;
    };
};
